using Microsoft.EntityFrameworkCore;
using Npgsql;
using Zed31rus.Apps.Authorization.Core.Attributes;
using Zed31rus.Apps.Authorization.Core.Dto.User;
using Zed31rus.Apps.Authorization.Core.Exceptions;
using Zed31rus.Apps.Authorization.Core.Managers;
using Zed31rus.Apps.Authorization.Core.Roles;
using Zed31rus.Options.Auth.Options;
using Zed31rus.Packages.Db.Auth;
using Zed31rus.Packages.Db.Auth.Models;
using Zed31rus.Packages.Libs.Hash;

namespace Zed31rus.Apps.Authorization.Core.Services;

public interface IAuthService
{
    Task<PublicUser> Register(
        string login,
        string nickname,
        string password,
        string email,
        string locale,
        CancellationToken ct = default);

    Task<AuthServiceLoginReturn> Login(
        string login,
        string password,
        CancellationToken ct = default);

    Task<AuthServiceRefreshReturn> Refresh(
        string incomingRefreshToken,
        CancellationToken ct = default);

    Task Logout(
        string incomingRefreshToken,
        CancellationToken ct = default);
}

public record AuthServiceLoginReturn(PersonalUser User, CoreSessionManagerSessionReturn Session);

public record AuthServiceRefreshReturn(PersonalUser User, CoreSessionManagerSessionReturn Session);

[Service]
internal class AuthService(
    ISessionManager sessionManager,
    IArgon2 argon,
    ISha256 sha256,
    IAuthDbContext db,
    IAuthOption authOptions,
    IUnconfirmedRole unconfirmedRole
    )
    : IAuthService
{
    public async Task<PublicUser> Register(string login, string nickname, string password, string email,
        string locale, CancellationToken ct = default)
    {
        var trimmedLogin = login.Trim();
        var normalizedLogin = trimmedLogin.ToLowerInvariant();
        var normalizedEmail = email.Trim().ToLowerInvariant();

        if (await db.Users.AnyAsync(user => user.Login.ToLower() == normalizedLogin, ct))
            throw new CoreBusinessExceptions.LoginAlreadyExists();
        if (await db.Users.AnyAsync(user => user.Email == normalizedEmail, ct))
            throw new CoreBusinessExceptions.EmailAlreadyExists();


        var passwordHash = await argon.CreateAsync(password);
        var rawUser = new User { Login = trimmedLogin, Nickname = nickname, Email = normalizedEmail, Role = unconfirmedRole.Name, PasswordHash = passwordHash, Locale = locale };
        db.Users.Add(rawUser);
        
        await db.SaveChangesAsync(ct);

        return rawUser.ToPublicUser();
    }

    public async Task<AuthServiceLoginReturn> Login(string login, string password, CancellationToken ct = default)
    {

        var normalizedLogin = login.Trim().ToLowerInvariant();
        var rawUser = await db.Users.SingleOrDefaultAsync(user => user.Login.ToLower() == normalizedLogin, ct);

        var passwordHash = rawUser?.PasswordHash ?? authOptions.DummyPasswordHash;
        var isPasswordCorrect = await argon.CompareAsync(password, passwordHash);

        if (rawUser is null || !isPasswordCorrect) throw new CoreBusinessExceptions.InvalidCredentialsException();
        
        var session = await sessionManager.CreateSession(rawUser);
        await db.SaveChangesAsync(ct);

        return new AuthServiceLoginReturn(rawUser.ToPersonalUser(), session);
    }

    public async Task<AuthServiceRefreshReturn> Refresh(string incomingRefreshToken, CancellationToken ct = default)
    {
        var hashedIncomingToken = await sha256.CreateAsync(incomingRefreshToken);
        var incomingRefreshTokenRecord = await db.RefreshTokens.Include(token => token.User)
            .FirstOrDefaultAsync(token => token.HashedToken == hashedIncomingToken, ct);
        if (incomingRefreshTokenRecord is null) throw new CoreBusinessExceptions.InvalidCredentialsException();

        var expired = DateTime.UtcNow > incomingRefreshTokenRecord.ExpiresAt;

        if (expired) throw new CoreBusinessExceptions.InvalidCredentialsException();

        db.RefreshTokens.Remove(incomingRefreshTokenRecord);

        var rawUser = incomingRefreshTokenRecord.User;
        var session = await sessionManager.CreateSession(rawUser);

        await db.SaveChangesAsync(ct);

        return new AuthServiceRefreshReturn(rawUser.ToPersonalUser(), session);
    }

    public async Task Logout(string incomingRefreshToken, CancellationToken ct = default)
    {
        var hashedIncomingToken = await sha256.CreateAsync(incomingRefreshToken);
        var incomingRefreshTokenRecord =
            await db.RefreshTokens.FirstOrDefaultAsync(token => token.HashedToken == hashedIncomingToken, ct);
        if (incomingRefreshTokenRecord is null) throw new CoreBusinessExceptions.InvalidCredentialsException();
        db.RefreshTokens.Remove(incomingRefreshTokenRecord);
        await db.SaveChangesAsync(ct);
    }
}
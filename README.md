
```
monorepo
├─ .dockerignore
├─ .prettierrc
├─ compose.yaml
├─ dotnet
│  ├─ Apps
│  │  ├─ Authorization
│  │  │  ├─ Clients
│  │  │  │  └─ External
│  │  │  │     └─ Web
│  │  │  │        ├─ appsettings.json
│  │  │  │        ├─ Attributes
│  │  │  │        │  └─ Manager.cs
│  │  │  │        ├─ Exceptions
│  │  │  │        │  └─ Business.cs
│  │  │  │        ├─ Extensions
│  │  │  │        │  └─ DI
│  │  │  │        │     └─ Manager.cs
│  │  │  │        ├─ Features
│  │  │  │        │  ├─ Auth
│  │  │  │        │  │  ├─ Controller.cs
│  │  │  │        │  │  ├─ Dto.cs
│  │  │  │        │  │  ├─ Routes.cs
│  │  │  │        │  │  └─ Validator.cs
│  │  │  │        │  ├─ Me
│  │  │  │        │  │  ├─ Controller.cs
│  │  │  │        │  │  ├─ Dto.cs
│  │  │  │        │  │  ├─ Routes.cs
│  │  │  │        │  │  └─ Validator.cs
│  │  │  │        │  └─ Users
│  │  │  │        │     ├─ Controller.cs
│  │  │  │        │     ├─ Dto.cs
│  │  │  │        │     ├─ Routes.cs
│  │  │  │        │     └─ Validator.cs
│  │  │  │        ├─ Filters
│  │  │  │        │  └─ Validation.cs
│  │  │  │        ├─ Handlers
│  │  │  │        │  └─ Exception.cs
│  │  │  │        ├─ Managers
│  │  │  │        │  └─ Session.cs
│  │  │  │        ├─ Middlewares
│  │  │  │        │  ├─ Authentication.cs
│  │  │  │        │  ├─ Authorization.cs
│  │  │  │        │  ├─ Cors.cs
│  │  │  │        │  └─ RateLimiter.cs
│  │  │  │        ├─ Openapi
│  │  │  │        │  ├─ Add.cs
│  │  │  │        │  └─ Specifications
│  │  │  │        │     └─ v1.json
│  │  │  │        ├─ packages.lock.json
│  │  │  │        ├─ Properties
│  │  │  │        │  └─ launchSettings.json
│  │  │  │        ├─ Transformers
│  │  │  │        │  ├─ BearerSecurity.cs
│  │  │  │        │  └─ ErrorResponses.cs
│  │  │  │        ├─ Validators
│  │  │  │        │  └─ Rules
│  │  │  │        │     └─ User.cs
│  │  │  │        ├─ WebExternalClient.cs
│  │  │  │        └─ WebExternalClient.csproj
│  │  │  └─ Core
│  │  │     ├─ Attributes
│  │  │     │  ├─ Handler.cs
│  │  │     │  ├─ Manager.cs
│  │  │     │  ├─ Permission.cs
│  │  │     │  ├─ Role.cs
│  │  │     │  └─ Service.cs
│  │  │     ├─ Base
│  │  │     │  ├─ Permission.cs
│  │  │     │  └─ Role.cs
│  │  │     ├─ Constants
│  │  │     │  └─ Oauth.cs
│  │  │     ├─ Core.csproj
│  │  │     ├─ Dto
│  │  │     │  └─ User
│  │  │     │     ├─ MappingExtensions.cs
│  │  │     │     └─ Models.cs
│  │  │     ├─ Exceptions
│  │  │     │  └─ Business.cs
│  │  │     ├─ Extensions
│  │  │     │  ├─ DI
│  │  │     │  │  ├─ Constants.cs
│  │  │     │  │  ├─ ExternalUse.cs
│  │  │     │  │  ├─ Handlers.cs
│  │  │     │  │  ├─ Managers.cs
│  │  │     │  │  ├─ Permissions.cs
│  │  │     │  │  ├─ Roles.cs
│  │  │     │  │  └─ Services.cs
│  │  │     │  ├─ Getters
│  │  │     │  │  └─ ClaimsPrincipal.cs
│  │  │     │  └─ Mappers
│  │  │     │     └─ User.cs
│  │  │     ├─ Handlers
│  │  │     │  └─ Exception.cs
│  │  │     ├─ Managers
│  │  │     │  ├─ Role.cs
│  │  │     │  └─ Session.cs
│  │  │     ├─ packages.lock.json
│  │  │     ├─ Permissions
│  │  │     │  ├─ Confirmation.cs
│  │  │     │  ├─ GetUsers.cs
│  │  │     │  └─ Me.cs
│  │  │     ├─ Roles
│  │  │     │  ├─ Admin.cs
│  │  │     │  ├─ Confirmed.cs
│  │  │     │  ├─ Default.cs
│  │  │     │  ├─ Owner.cs
│  │  │     │  └─ Unconfirmed.cs
│  │  │     └─ Services
│  │  │        ├─ Account.cs
│  │  │        ├─ Auth.cs
│  │  │        ├─ Me.cs
│  │  │        ├─ Oauth
│  │  │        │  └─ Discord.cs
│  │  │        └─ Users.cs
│  │  └─ Util
│  │     ├─ packages.lock.json
│  │     ├─ Program.cs
│  │     └─ Util.csproj
│  ├─ Directory.Build.props
│  ├─ Directory.Packages.props
│  ├─ Monorepo.slnx
│  ├─ Options
│  │  ├─ Auth
│  │  │  ├─ Auth.csproj
│  │  │  ├─ Extensions
│  │  │  │  └─ DI
│  │  │  │     └─ Use.cs
│  │  │  ├─ Options
│  │  │  │  ├─ Auth.cs
│  │  │  │  ├─ Connection.cs
│  │  │  │  ├─ Encryption.cs
│  │  │  │  ├─ Jwt.cs
│  │  │  │  ├─ RefreshToken.cs
│  │  │  │  └─ Session.cs
│  │  │  └─ packages.lock.json
│  │  ├─ Global
│  │  │  ├─ Extensions
│  │  │  │  └─ DI
│  │  │  │     └─ Use.cs
│  │  │  ├─ Global.csproj
│  │  │  ├─ Options
│  │  │  │  └─ Domain.cs
│  │  │  └─ packages.lock.json
│  │  ├─ Infra
│  │  │  ├─ Extensions
│  │  │  │  └─ DI
│  │  │  │     └─ Use.cs
│  │  │  ├─ Infra.csproj
│  │  │  ├─ Options
│  │  │  │  ├─ Discord.cs
│  │  │  │  └─ RabbitMq.cs
│  │  │  └─ packages.lock.json
│  │  └─ Shared
│  │     ├─ Attributes
│  │     │  └─ Value.cs
│  │     ├─ Constants
│  │     │  └─ Value.cs
│  │     ├─ Extensions
│  │     │  └─ DI
│  │     │     └─ Use.cs
│  │     ├─ packages.lock.json
│  │     └─ Shared.csproj
│  ├─ Packages
│  │  ├─ Db
│  │  │  └─ Auth
│  │  │     ├─ AuthDb.csproj
│  │  │     ├─ Configurations
│  │  │     │  ├─ OauthAccount.cs
│  │  │     │  ├─ RefreshToken.cs
│  │  │     │  ├─ User.cs
│  │  │     │  └─ VerificationCode.cs
│  │  │     ├─ Context.cs
│  │  │     ├─ ContextFactory.cs
│  │  │     ├─ Exceptions
│  │  │     │  └─ Db.cs
│  │  │     ├─ Migrations
│  │  │     │  ├─ 20261101071750_Initial.cs
│  │  │     │  ├─ 20261101071750_Initial.Designer.cs
│  │  │     │  └─ AuthDbContextModelSnapshot.cs
│  │  │     ├─ Models
│  │  │     │  ├─ OauthAccount.cs
│  │  │     │  ├─ RefreshToken.cs
│  │  │     │  ├─ User.cs
│  │  │     │  └─ VerificationCode.cs
│  │  │     ├─ packages.lock.json
│  │  │     └─ ServiceExtensions.cs
│  │  ├─ Infra
│  │  │  ├─ Clients
│  │  │  │  └─ Generated
│  │  │  │     ├─ kiota-lock.json
│  │  │  │     └─ Zed31rus
│  │  │  │        └─ Infra
│  │  │  │           └─ Clients
│  │  │  │              └─ Auth
│  │  │  │                 ├─ Auth
│  │  │  │                 │  ├─ AuthRequestBuilder.cs
│  │  │  │                 │  ├─ Login
│  │  │  │                 │  │  ├─ AuthLoginResponse429Error.cs
│  │  │  │                 │  │  ├─ AuthLoginResponse500Error.cs
│  │  │  │                 │  │  └─ LoginRequestBuilder.cs
│  │  │  │                 │  ├─ Logout
│  │  │  │                 │  │  ├─ Logout429Error.cs
│  │  │  │                 │  │  ├─ Logout500Error.cs
│  │  │  │                 │  │  └─ LogoutRequestBuilder.cs
│  │  │  │                 │  ├─ Refresh
│  │  │  │                 │  │  ├─ AuthRefreshResponse429Error.cs
│  │  │  │                 │  │  ├─ AuthRefreshResponse500Error.cs
│  │  │  │                 │  │  └─ RefreshRequestBuilder.cs
│  │  │  │                 │  └─ Register
│  │  │  │                 │     ├─ AuthRegisterResponse429Error.cs
│  │  │  │                 │     ├─ AuthRegisterResponse500Error.cs
│  │  │  │                 │     └─ RegisterRequestBuilder.cs
│  │  │  │                 ├─ AuthHttpClient.cs
│  │  │  │                 ├─ Me
│  │  │  │                 │  ├─ Get
│  │  │  │                 │  │  ├─ GetRequestBuilder.cs
│  │  │  │                 │  │  ├─ MeGetResponse401Error.cs
│  │  │  │                 │  │  ├─ MeGetResponse403Error.cs
│  │  │  │                 │  │  ├─ MeGetResponse429Error.cs
│  │  │  │                 │  │  └─ MeGetResponse500Error.cs
│  │  │  │                 │  ├─ MeRequestBuilder.cs
│  │  │  │                 │  └─ Update
│  │  │  │                 │     ├─ Find
│  │  │  │                 │     │  ├─ Email
│  │  │  │                 │     │  │  ├─ EmailRequestBuilder.cs
│  │  │  │                 │     │  │  ├─ MeUpdateEmailFindResponse401Error.cs
│  │  │  │                 │     │  │  ├─ MeUpdateEmailFindResponse403Error.cs
│  │  │  │                 │     │  │  ├─ MeUpdateEmailFindResponse429Error.cs
│  │  │  │                 │     │  │  └─ MeUpdateEmailFindResponse500Error.cs
│  │  │  │                 │     │  ├─ FindRequestBuilder.cs
│  │  │  │                 │     │  └─ Login
│  │  │  │                 │     │     ├─ LoginRequestBuilder.cs
│  │  │  │                 │     │     ├─ MeUpdateLoginFindResponse401Error.cs
│  │  │  │                 │     │     ├─ MeUpdateLoginFindResponse403Error.cs
│  │  │  │                 │     │     ├─ MeUpdateLoginFindResponse429Error.cs
│  │  │  │                 │     │     └─ MeUpdateLoginFindResponse500Error.cs
│  │  │  │                 │     ├─ Nickname
│  │  │  │                 │     │  ├─ MeUpdateNicknameResponse401Error.cs
│  │  │  │                 │     │  ├─ MeUpdateNicknameResponse403Error.cs
│  │  │  │                 │     │  ├─ MeUpdateNicknameResponse429Error.cs
│  │  │  │                 │     │  ├─ MeUpdateNicknameResponse500Error.cs
│  │  │  │                 │     │  └─ NicknameRequestBuilder.cs
│  │  │  │                 │     └─ UpdateRequestBuilder.cs
│  │  │  │                 ├─ Models
│  │  │  │                 │  ├─ AuthLoginRequest.cs
│  │  │  │                 │  ├─ AuthLoginResponse.cs
│  │  │  │                 │  ├─ AuthRefreshResponse.cs
│  │  │  │                 │  ├─ AuthRegisterRequest.cs
│  │  │  │                 │  ├─ AuthRegisterResponse.cs
│  │  │  │                 │  ├─ MeGetResponse.cs
│  │  │  │                 │  ├─ MeResponse.cs
│  │  │  │                 │  ├─ MeUpdateEmailFindRequest.cs
│  │  │  │                 │  ├─ MeUpdateEmailFindResponse.cs
│  │  │  │                 │  ├─ MeUpdateLoginFindRequest.cs
│  │  │  │                 │  ├─ MeUpdateLoginFindResponse.cs
│  │  │  │                 │  ├─ MeUpdateNicknameRequest.cs
│  │  │  │                 │  ├─ MeUpdateNicknameResponse.cs
│  │  │  │                 │  ├─ PersonalUser.cs
│  │  │  │                 │  ├─ ProblemDetails.cs
│  │  │  │                 │  ├─ PublicUser.cs
│  │  │  │                 │  ├─ UsersGetByEmailResponse.cs
│  │  │  │                 │  ├─ UsersGetByLoginResponse.cs
│  │  │  │                 │  ├─ UsersGetByNickNameResponse.cs
│  │  │  │                 │  └─ UsersGetByUuidResponse.cs
│  │  │  │                 └─ Users
│  │  │  │                    ├─ Get
│  │  │  │                    │  ├─ Email
│  │  │  │                    │  │  ├─ EmailRequestBuilder.cs
│  │  │  │                    │  │  ├─ UsersGetByEmailResponse401Error.cs
│  │  │  │                    │  │  ├─ UsersGetByEmailResponse403Error.cs
│  │  │  │                    │  │  ├─ UsersGetByEmailResponse429Error.cs
│  │  │  │                    │  │  └─ UsersGetByEmailResponse500Error.cs
│  │  │  │                    │  ├─ GetRequestBuilder.cs
│  │  │  │                    │  ├─ Login
│  │  │  │                    │  │  ├─ LoginRequestBuilder.cs
│  │  │  │                    │  │  ├─ UsersGetByLoginResponse401Error.cs
│  │  │  │                    │  │  ├─ UsersGetByLoginResponse403Error.cs
│  │  │  │                    │  │  ├─ UsersGetByLoginResponse429Error.cs
│  │  │  │                    │  │  └─ UsersGetByLoginResponse500Error.cs
│  │  │  │                    │  ├─ Nickname
│  │  │  │                    │  │  ├─ NicknameRequestBuilder.cs
│  │  │  │                    │  │  ├─ UsersGetByNickNameResponse401Error.cs
│  │  │  │                    │  │  ├─ UsersGetByNickNameResponse403Error.cs
│  │  │  │                    │  │  ├─ UsersGetByNickNameResponse429Error.cs
│  │  │  │                    │  │  └─ UsersGetByNickNameResponse500Error.cs
│  │  │  │                    │  └─ Uuid
│  │  │  │                    │     ├─ UsersGetByUuidResponse401Error.cs
│  │  │  │                    │     ├─ UsersGetByUuidResponse403Error.cs
│  │  │  │                    │     ├─ UsersGetByUuidResponse429Error.cs
│  │  │  │                    │     ├─ UsersGetByUuidResponse500Error.cs
│  │  │  │                    │     └─ UuidRequestBuilder.cs
│  │  │  │                    └─ UsersRequestBuilder.cs
│  │  │  ├─ Discord
│  │  │  │  ├─ Oauth.cs
│  │  │  │  └─ Users.cs
│  │  │  ├─ Exceptions
│  │  │  │  └─ Discord.cs
│  │  │  ├─ Extensions
│  │  │  │  └─ DI
│  │  │  │     └─ Use.cs
│  │  │  ├─ Infra.csproj
│  │  │  ├─ packages.lock.json
│  │  │  └─ RabbitMq
│  │  │     └─ RabbitMq.cs
│  │  └─ Libs
│  │     ├─ Encryption
│  │     │  └─ Aes256Gcm.cs
│  │     ├─ Extensions
│  │     │  └─ DI
│  │     │     ├─ Encryption.cs
│  │     │     ├─ Hash.cs
│  │     │     └─ Tokens.cs
│  │     ├─ Hash
│  │     │  ├─ Argon2.cs
│  │     │  └─ Sha256.cs
│  │     ├─ Libs.csproj
│  │     ├─ packages.lock.json
│  │     ├─ Proxies
│  │     │  └─ ErrorHandler.cs
│  │     ├─ Reflection
│  │     │  ├─ Attributes.cs
│  │     │  └─ Interface.cs
│  │     └─ Tokens
│  │        ├─ Hex.cs
│  │        └─ Jwt.cs
│  └─ Shared
│     ├─ Base
│     │  └─ ExceptionHandler.cs
│     ├─ packages.lock.json
│     ├─ Path.cs
│     └─ Shared.csproj
├─ eslint.config.ts
├─ LICENSE
├─ README.md
└─ ts
   ├─ apps
   │  ├─ mail
   │  │  └─ core
   │  │     ├─ base
   │  │     │  └─ template.ts
   │  │     ├─ i18n
   │  │     │  └─ index.ts
   │  │     ├─ manager
   │  │     │  ├─ mail.ts
   │  │     │  └─ render.ts
   │  │     ├─ package.json
   │  │     ├─ services
   │  │     │  └─ mail.ts
   │  │     ├─ templates
   │  │     │  └─ auth
   │  │     │     ├─ emailVerification
   │  │     │     │  ├─ index.tsx
   │  │     │     │  └─ locales
   │  │     │     │     ├─ en.json
   │  │     │     │     └─ ru.json
   │  │     │     ├─ emailVerified
   │  │     │     │  ├─ index.tsx
   │  │     │     │  └─ locales
   │  │     │     │     ├─ en.json
   │  │     │     │     └─ ru.json
   │  │     │     ├─ passwordChanged
   │  │     │     │  ├─ index.tsx
   │  │     │     │  └─ locales
   │  │     │     │     ├─ en.json
   │  │     │     │     └─ ru.json
   │  │     │     ├─ passwordReset
   │  │     │     │  ├─ index.tsx
   │  │     │     │  └─ locales
   │  │     │     │     ├─ en.json
   │  │     │     │     └─ ru.json
   │  │     │     └─ welcome
   │  │     │        ├─ index.tsx
   │  │     │        └─ locales
   │  │     │           ├─ en.json
   │  │     │           └─ ru.json
   │  │     └─ tsconfig.json
   │  └─ tsconfig.base.json
   ├─ options
   │  ├─ global
   │  │  ├─ index.ts
   │  │  └─ package.json
   │  ├─ mail
   │  │  ├─ index.ts
   │  │  ├─ package-lock.json
   │  │  ├─ package.json
   │  │  └─ tsconfig.json
   │  ├─ shared
   │  │  ├─ index.ts
   │  │  ├─ package-lock.json
   │  │  ├─ package.json
   │  │  └─ tsconfig.json
   │  └─ tsconfig.base.json
   ├─ package-lock.json
   ├─ package.json
   ├─ tsconfig.base.json
   └─ tsconfig.json

```
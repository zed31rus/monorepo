using Zed31rus.Options.Infra.Options;
using Zed31rus.Options.Shared.Attributes;
using Zed31rus.Options.Shared.Constants;

namespace Zed31rus.Options.Infra.Values;

public  static class TemplateValues
{
    [Value(ValueConstants.ValueTypes.Template)]
    public static readonly DiscordOption Jwt = new()
    {
        ClientId = "123456789012345678",
        ClientSecret = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
        ApiEndpoint = "https://nicetemplate.website",
        RedirectUri = "http://localhost:3000/oauth2/discord/callback"
    };
    
    [Value(ValueConstants.ValueTypes.Template)]
    public static readonly IRabbitMqOption RabbitMq = new RabbitMqOption()
    {
        Host = "localhost",
        Port = 5672,
        User = "Template",
        Password = "Template",
        VirtualHost = "/",
        AutoProvision = true
    };
}
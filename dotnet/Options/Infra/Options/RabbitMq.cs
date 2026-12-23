namespace Zed31rus.Options.Infra.Options;

public interface IRabbitMqOption
{
    public string Host { get; }
    public int Port { get; }
    public string User { get; }
    public string Password { get; }
    public string VirtualHost { get; }
    public bool AutoProvision { get; }
}

public class RabbitMqOption : IRabbitMqOption
{
    public required string Host { get; init; }
    public required int Port { get; init; }
    public required string User { get; init; }
    public required string Password { get; init; }
    public required string VirtualHost { get; init; }
    public required bool AutoProvision { get; init; }
}
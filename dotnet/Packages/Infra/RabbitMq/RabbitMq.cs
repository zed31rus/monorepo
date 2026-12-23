using Wolverine;
using Wolverine.RabbitMQ;
using Wolverine.RabbitMQ.Internal;
using Zed31rus.Options.Infra.Options;

public class Connector(IRabbitMqOption option)
{
    public RabbitMqTransportExpression Connect(WolverineOptions opts)
    {
        var rabbit = opts.UseRabbitMq(f =>
        {
            f.HostName = option.Host;
            f.Port = option.Port;
            f.UserName = option.User;
            f.Password = option.Password;
            f.VirtualHost = option.VirtualHost;
        });

        if (option.AutoProvision) rabbit.AutoProvision();

        return rabbit;
    }
}
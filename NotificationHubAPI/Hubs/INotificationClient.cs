using NotificationHubAPI.Models;

namespace NotificationHubAPI.Hubs;

public interface INotificationClient
{
    Task ReceiveNotification(NotificationPayload notification);
}
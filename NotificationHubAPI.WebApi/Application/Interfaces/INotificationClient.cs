using NotificationHubAPI.Domain.Entities;

namespace NotificationHubAPI.Application.Interfaces;

public interface INotificationClient
{
    Task ReceiveNotification(NotificationPayload notification);
}
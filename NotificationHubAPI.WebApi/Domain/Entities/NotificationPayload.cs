using NotificationHubAPI.Domain.Enums;

namespace NotificationHubAPI.Domain.Entities;
public class NotificationPayload
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string Message { get; set; } = string.Empty;
    public NotificationUrgency Urgency { get; set; } = NotificationUrgency.Low;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
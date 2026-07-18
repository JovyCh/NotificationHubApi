using Microsoft.AspNetCore.SignalR;
using NotificationHubAPI.Application.Interfaces;
using NotificationHubAPI.Domain.Entities;
using NotificationHubAPI.Domain.Enums;
using NotificationHubAPI.Infrastructure.Hubs;

namespace NotificationHubAPI.Infrastructure.Services;

public class AutomatedNotificationWorker : BackgroundService
{
    private readonly IHubContext<NotificationHub, INotificationClient> _hubContext;
    private readonly ILogger<AutomatedNotificationWorker> _logger;
    private readonly Random _random = new();

    public AutomatedNotificationWorker(
        IHubContext<NotificationHub, INotificationClient> hubContext,
        ILogger<AutomatedNotificationWorker> logger)
    {
        _hubContext = hubContext;
        _logger = logger;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        _logger.LogInformation("Automated Notification Worker started.");

        var targetUsers = new[] { "alice", "bob" };
        int index = 0;

        while (!stoppingToken.IsCancellationRequested)
        {
            await Task.Delay(TimeSpan.FromSeconds(5), stoppingToken);

            var notification = GenerateMockNotification();

            var targetUser = targetUsers[index % targetUsers.Length];
            index++;

            _logger.LogInformation("Sending targeted notification to {User}: {Message}", targetUser, notification.Message);

            await _hubContext.Clients.User(targetUser).ReceiveNotification(notification);
        }
    }

    private NotificationPayload GenerateMockNotification()
    {
        var messages = new[]
        {
            "Server CPU usage spiked above 85% 🖥️",
            "New user registration completed successfully 👤",
            "Database backup finished processing 💾",
            "Payment transaction processed successfully 💳",
            "Critical system update available ⚠️"
        };

        var randomMessage = messages[_random.Next(messages.Length)];

        var randomUrgency = (NotificationUrgency)_random.Next(3);

        return new NotificationPayload
        {
            Message = randomMessage,
            Urgency = randomUrgency
        };
    }
}
using Microsoft.AspNetCore.SignalR;
using NotificationHubAPI.Application.Interfaces;

namespace NotificationHubAPI.Infrastructure.Hubs;

public class NotificationHub : Hub<INotificationClient>
{
    public override async Task OnConnectedAsync()
    {
        var userId = Context.UserIdentifier;
        Console.WriteLine($"User {userId} connected via WebSocket.");

        await base.OnConnectedAsync();
    }
}
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using NotificationHubAPI.Application.Interfaces;
using NotificationHubAPI.Domain.Enums;
using NotificationHubAPI.Infrastructure.Hubs;
using NotificationHubAPI.Domain.Entities;

namespace NotificationHubAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TestController : ControllerBase
{
    private readonly IHubContext<NotificationHub, INotificationClient> _hubContext;

    public TestController(IHubContext<NotificationHub, INotificationClient> hubContext)
    {
        _hubContext = hubContext;
    }

    [HttpPost("trigger")]
    public async Task<IActionResult> TriggerNotification(string message, NotificationUrgency urgency)
    {
        var payload = new NotificationPayload
        {
            Message = message,
            Urgency = urgency
        };

        // This sends the message straight down the WebSocket pipe to React
        await _hubContext.Clients.All.ReceiveNotification(payload);

        return Ok(new { Sent = true });
    }
}
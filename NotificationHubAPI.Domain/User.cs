namespace NotificationHubAPI.Domain.Models
{
    public class User
    {
        public Guid id { get; set; }
        public string name { get; set; } = string.Empty;
        public string passwordHash { get; set; } = string.Empty;
    }
}

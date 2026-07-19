using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using NotificationHubAPI.Domain.Models;

namespace NotificationHubAPI.Application.Interfaces
{
    public interface IApplicationDbContext
    {
        DbSet<User> Users { get; }

        Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
    }
}
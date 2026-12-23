using Portfolio.API.Models;

namespace Portfolio.API.Interfaces;

public interface IEmailService
{
    Task SendContactMessageAsync(ContactRequest request, CancellationToken cancellationToken);
}

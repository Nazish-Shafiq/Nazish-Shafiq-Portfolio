using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Portfolio.API.Interfaces;
using Portfolio.API.Models;
using Resend;

namespace Portfolio.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[EnableRateLimiting("contact")]
public sealed class ContactController(IEmailService emailService, ILogger<ContactController> logger) : ControllerBase
{
    [HttpPost]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status429TooManyRequests)]
    [ProducesResponseType(StatusCodes.Status502BadGateway)]
    public async Task<IActionResult> Post(ContactRequest request, CancellationToken cancellationToken)
    {
        if (!string.IsNullOrWhiteSpace(request.Website))
            return BadRequest(new { message = "Spam protection rejected the request." });

        if (!TryValidateModel(request))
            return ValidationProblem(ModelState);

        try
        {
            await emailService.SendContactMessageAsync(request, cancellationToken);
            return NoContent();
        }
        catch (InvalidOperationException ex)
        {
            logger.LogWarning(ex, "Email delivery is not configured.");
            return StatusCode(StatusCodes.Status503ServiceUnavailable, new { message = "Email delivery is temporarily unavailable." });
        }
        catch (ResendException ex)
        {
            logger.LogError("Resend rejected a contact email. Status: {StatusCode}", ex.StatusCode);
            return StatusCode(StatusCodes.Status502BadGateway, new { message = "The email provider rejected the request. Please try again later." });
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Failed to send portfolio contact message.");
            return StatusCode(StatusCodes.Status500InternalServerError, new { message = "Unable to send the message right now." });
        }
    }
}

using System.Net;
using Portfolio.API.Interfaces;
using Portfolio.API.Models;
using Resend;

namespace Portfolio.API.Services;

public sealed class EmailService(IResend resend, IConfiguration configuration) : IEmailService
{
    public async Task SendContactMessageAsync(ContactRequest request, CancellationToken cancellationToken)
    {
        var apiKey = configuration["Resend:ApiKey"];
        var recipient = configuration["Email:Recipient"];
        var sender = configuration["Resend:Sender"] ?? configuration["Email:Sender"];

        if (string.IsNullOrWhiteSpace(apiKey))
            throw new InvalidOperationException("Resend is not configured.");

        if (string.IsNullOrWhiteSpace(recipient) || string.IsNullOrWhiteSpace(sender))
            throw new InvalidOperationException("Email recipient or sender is not configured.");

        var message = new EmailMessage
        {
            From = sender,
            Subject = $"Portfolio contact: {request.Subject}",
            HtmlBody = BuildHtml(request),
            TextBody = $"Name: {request.Name}\nEmail: {request.Email}\nSubject: {request.Subject}\n\n{request.Message}",
            ReplyTo = request.Email,
        };
        message.To.Add(recipient);

        await resend.EmailSendAsync(message, cancellationToken);
    }

    private static string BuildHtml(ContactRequest request)
    {
        var name = WebUtility.HtmlEncode(request.Name);
        var email = WebUtility.HtmlEncode(request.Email);
        var subject = WebUtility.HtmlEncode(request.Subject);
        var message = WebUtility.HtmlEncode(request.Message).Replace("\r\n", "<br>").Replace("\n", "<br>");

        return $$"""
        <!doctype html>
        <html>
          <body style="margin:0;background:#f1f5f9;font-family:Arial,sans-serif;color:#334155;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
              <tr><td align="center" style="padding:32px 16px;">
                <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;background:#fff;border-radius:12px;overflow:hidden;">
                  <tr><td style="background:#2563eb;padding:24px;color:#fff;"><h1 style="margin:0;font-size:22px;">New portfolio enquiry</h1></td></tr>
                  <tr><td style="padding:28px;">
                    <p><strong>Name:</strong> {{name}}</p>
                    <p><strong>Email:</strong> {{email}}</p>
                    <p><strong>Subject:</strong> {{subject}}</p>
                    <hr style="border:0;border-top:1px solid #e2e8f0;margin:24px 0;">
                    <p style="white-space:normal;line-height:1.6;">{{message}}</p>
                  </td></tr>
                </table>
              </td></tr>
            </table>
          </body>
        </html>
        """;
    }
}

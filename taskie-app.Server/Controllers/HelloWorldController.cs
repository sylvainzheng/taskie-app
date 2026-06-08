using Microsoft.AspNetCore.Mvc;

namespace taskie_app.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HelloWorldController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new { message = "hello world" });
    }
}
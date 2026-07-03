using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using SystemHospital.Server.Models;
using SystemHospital.Server.Data;

namespace SystemHospital.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _config;

        public AuthController(AppDbContext context, IConfiguration config)
        {
            _context = context;
            _config = config;
        }

        
        [HttpPost("register")]
        public IActionResult Register(ApplicationUser user)
        {
            var existingUser = _context.ApplicationUsers.FirstOrDefault(x => x.Email == user.Email);

            if (existingUser != null)
                return BadRequest("User already exists");

            // store plain password
            _context.ApplicationUsers.Add(user);
            _context.SaveChanges();

            // create JWT token
            var claims = new[]
            {
                new Claim(ClaimTypes.Name, user.Email),
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString())
            };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_config["Jwt:Key"])
            );

            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddDays(1),
                signingCredentials: creds
            );

            var jwt = new JwtSecurityTokenHandler().WriteToken(token);

            return Ok(new
            {
                token = jwt,
                email = user.Email
            });
        }

        [HttpPost("login")]
        public IActionResult Login(ApplicationUser user)
        {
            var dbUser = _context.ApplicationUsers.FirstOrDefault(x => x.Email == user.Email);

            if (dbUser == null)
                return Unauthorized("Invalid email");

            // plain password check
            if (dbUser.Password != user.Password)
                return Unauthorized("Invalid password");

            // create JWT toke
            var claims = new[]
            {
                new Claim(ClaimTypes.Name, dbUser.Email),
                new Claim(ClaimTypes.NameIdentifier, dbUser.Id.ToString())
            };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_config["Jwt:Key"])
            );

            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddDays(1),
                signingCredentials: creds
            );

            var jwt = new JwtSecurityTokenHandler().WriteToken(token);

            return Ok(new
            {
                token = jwt,
                email = dbUser.Email
            });
        }
    }
}
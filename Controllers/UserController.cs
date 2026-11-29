
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using ShopAPI.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authorization;

namespace ShopAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly ApplicationDbContaxt contaxt;
        private readonly PasswordHasher<User> passwordHasher;

        private readonly IConfiguration configuration;

        public UserController(
            ApplicationDbContaxt contaxt,
            IConfiguration configuration)
        {
            this.contaxt = contaxt;
            this.configuration = configuration;

            passwordHasher = new PasswordHasher<User>();
        }

        // REGISTER / CREATE USER
        [HttpPost]
        public async Task<IActionResult> creat(User u)
        {
            var existing = await contaxt.Users
                .AnyAsync(x => x.Email == u.Email);

            if (existing)
                return BadRequest("Email already exists");

            u.Password = passwordHasher.HashPassword(u, u.Password);

            await contaxt.Users.AddAsync(u);
            await contaxt.SaveChangesAsync();

            return Ok("User created successfully");
        }

        // LOGIN WITH JWT

        [AllowAnonymous]
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto data)
        {
            // 1. Find user by email
            var user = await contaxt.Users
                .FirstOrDefaultAsync(x => x.Email == data.Email);

            if (user == null)
            {
                return BadRequest("Invalid Email or Password");
            }

            // 2. Verify Password
            var result = passwordHasher.VerifyHashedPassword(user, user.Password, data.Password);
            if (result==PasswordVerificationResult.Failed)
            {
                return BadRequest("invalid email or password");
            }
            // 3. Get JWT settings
            var key = configuration["Jwt:Key"];
            var issuer = configuration["Jwt:Issuer"];
            var audience = configuration["Jwt:Audience"];

            if (string.IsNullOrEmpty(key) ||
                string.IsNullOrEmpty(issuer) ||
                string.IsNullOrEmpty(audience))
            {
                return StatusCode(500, "JWT configuration missing");
            }

            // 4. Create Claims
            var claims = new[]
            {
        new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
        new Claim(ClaimTypes.Name, user.Name),
        new Claim(ClaimTypes.Email, user.Email),
        new Claim(ClaimTypes.Role,user.Role),
    };

            // 5. Create Security Key
            var securityKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(key)
            );

            var credentials = new SigningCredentials(
                securityKey,
                SecurityAlgorithms.HmacSha256
            );

            // 6. Generate JWT Token
            var token = new JwtSecurityToken(
                issuer: issuer,
                audience: audience,
                claims: claims,
                expires: DateTime.UtcNow.AddHours(2),
                signingCredentials: credentials
            );

            // 7. Convert Token into String
            var jwtToken = new JwtSecurityTokenHandler()
                .WriteToken(token);

            // 8. Return Token
            return Ok(new
            {
                message = "Login Successfully",
                token = jwtToken,
                expiration = token.ValidTo,
                role=user.Role
            });
        }


        // GET USERS
        // GET USERS - JWT Protected
        [HttpGet]
        //[Authorize]
        public async Task<IActionResult> Read()
        {
            var users = await contaxt.Users
                .Select(x => new
                {
                    x.Id,
                    x.Name,
                    x.Address,
                    x.Email
                })
                .ToListAsync();

            return Ok(users);
        }

        // DELETE USER
        [HttpDelete("{id}")]
        public async Task<IActionResult> delete(int id)
        {
            var t = await contaxt.Users.FindAsync(id);

            if (t == null)
            {
                return BadRequest("id not found");
            }

            contaxt.Users.Remove(t);
            await contaxt.SaveChangesAsync();

            return Ok("id is delete");
        }
    }

    public class LoginDto
    {
        public string Email { get; set; } = "";

        public string Password { get; set; } = "";
    }
}

using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ShopAPI.Models;

namespace ShopAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CustomerController : ControllerBase
    {


        private readonly ApplicationDbContaxt contaxt;
        public CustomerController(ApplicationDbContaxt contaxt)
        {
            this.contaxt = contaxt;
        }
        [HttpPost]
        public async Task<IActionResult> creat(Customer customer)
        {
            await contaxt.Customers.AddAsync(customer);
            await contaxt.SaveChangesAsync();
            return Ok("creat is done");
        }


        [HttpGet]
        public async Task<IActionResult> read()
        {
            var h = await contaxt.Customers.ToListAsync();
            return Ok(h);
        }

        [HttpPut]
        public async Task<IActionResult> update(Customer customer)
        {
            contaxt.Customers.Update(customer);
            await contaxt.SaveChangesAsync();
            return Ok("update is done");
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> delete(int id)
        {
            var t = await contaxt.Customers.FindAsync(id);
            if (t == null)
            {
                return BadRequest("od not found");
            }

            contaxt.Customers.Remove(t);
            await contaxt.SaveChangesAsync();
            return Ok("id is delete");




        }



































    }
}

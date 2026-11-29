using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ShopAPI.Models;

namespace ShopAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        private readonly ApplicationDbContaxt contaxt;
        public ProductController(ApplicationDbContaxt contaxt)
        {
            this.contaxt = contaxt;
        }
        [HttpPost]
        public async Task<IActionResult> creat(Product pro)
        {
            var cat = await contaxt.Categories.FirstOrDefaultAsync(c => c.Id == pro.CategoryId);
            if (cat == null)
            {
                return BadRequest("Category not found,select correct categorey");
            }
            pro.category = null;
            await contaxt.Products.AddAsync(pro);
            await contaxt.SaveChangesAsync();
            return Ok("creat is done");
        }


        [HttpGet]
        public async Task<IActionResult> read()
        {
            var t = await contaxt.Products.Include(p=>p.category).ToListAsync();
            return Ok(t);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> update([FromRoute]int id,[FromBody] Product pro)
        {
            pro.Id = id;
            pro.category = null;
            contaxt.Products.Update(pro);
            await contaxt.SaveChangesAsync();
            return Ok("update is done");
        }

        [HttpDelete("{Id}")]
        public async Task<IActionResult> delete(int Id)
        {
            var t = await contaxt.Products.FindAsync(Id);
            if (t == null)
            {
                return BadRequest("od not found");
            }

            contaxt.Products.Remove(t);
            await contaxt.SaveChangesAsync();
            return Ok("id is delete");




        }




































    }
}

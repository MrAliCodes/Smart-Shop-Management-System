using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ApplicationModels;
using Microsoft.EntityFrameworkCore;
using ShopAPI.Models;

namespace ShopAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoryController : ControllerBase
    {
        private readonly ApplicationDbContaxt contaxt;
        public CategoryController(ApplicationDbContaxt contaxt)
        {
            this.contaxt = contaxt;
        }
        [HttpPost]
        public async Task<IActionResult> creat(Category category)
        {
            await contaxt.Categories.AddAsync(category);
            await contaxt.SaveChangesAsync();
            return Ok("creat is done");
        }


        [HttpGet]
        public async Task <IActionResult> read()
        {
            var w = await contaxt.Categories.ToListAsync();
            return Ok(w);
        }

        [HttpPut("{Id}")]
        public async Task<IActionResult> update(Category category)
        {
            contaxt.Categories.Update(category);
            await contaxt.SaveChangesAsync();
            return Ok("update is done");
        }

        [HttpDelete("{Id}")]
        public async Task<IActionResult> delete(int id)
        {
            var t = await contaxt.Categories.FindAsync(id);
            if(t == null)
            {
                return BadRequest("od not found");
            }

            contaxt.Categories.Remove(t);
            await contaxt.SaveChangesAsync();
            return Ok("id is delete");




        }




    }
}

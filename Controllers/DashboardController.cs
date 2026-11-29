using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ShopAPI.Models;

namespace ShopAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly ApplicationDbContaxt contaxt;
        public DashboardController(ApplicationDbContaxt contaxt)
        {
            this.contaxt = contaxt; 
        }


        [HttpGet]
        public async Task<IActionResult> getdashboard()
        {
          var totalProducts=await contaxt.Products.CountAsync();
            var totalCategories=await contaxt.Categories.CountAsync();
            var totalUsers=await contaxt.Users.CountAsync();
            var totalSales=await contaxt.Sale.CountAsync();
            var totalSaleAmount = await contaxt.Sale.SumAsync(s => (decimal?)s.Total) ?? 0;
            var LowStockProducts=await contaxt.Products.Where(p=>p.Stock<5).CountAsync();

            return Ok(new
            {
                totalProducts = totalProducts,
                totalCategories = totalCategories,
                totalUsers = totalUsers,
                totalSales = totalSales,
                totalSaleAmount = totalSaleAmount,
                LowStock = LowStockProducts

            });


        }


    }
}

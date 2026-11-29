using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ShopAPI.Models;

namespace ShopAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SaleController : ControllerBase
    {




        private readonly ApplicationDbContaxt contaxt;
        public SaleController(ApplicationDbContaxt contaxt)
        {
            this.contaxt = contaxt;
        }
        [HttpPost]
        public async Task<IActionResult> creatSale(Sale sale)
        {
            var product=await contaxt.Products.FindAsync(sale.ProductId);
            if (product == null)
            {
                return NotFound();
            }
            sale.Total = product.Price * sale.Quantity;
            sale.Date=DateTime.Now;
            if(string.IsNullOrEmpty(sale.BillId) )
            {
                sale.BillId= Guid.NewGuid().ToString();
            }
            product.Stock = product.Stock - sale.Quantity;
           

            contaxt.Sale.Add(sale);
            await contaxt.SaveChangesAsync();
            return Ok(sale);
        }

        [HttpGet]
        public async Task<IActionResult> GetSales()
        {
            var sales = await contaxt.Sale
                .Include(s => s.Customer)
                .Include(s => s.Product)
                .ToListAsync();

            var grouped = sales
                .GroupBy(s => s.BillId)
                .Select(g => new SaleGroupDto
                {
                    BillId=g.Key,
                    CustomerId=g.First().CustomerId,
                    CustomerName= g.First().Customer != null ? g.First().Customer.Name : g.First().CustomerId.ToString(),
                    Date = g.First().Date,
                    PaymentMethod = g.First().PaymentMethod,
                    Products=g.Select(x => x.Product != null ? x.Product.Name : x.ProductId.ToString()).ToList(),
                    TotalQuantity=g.Sum(x=>x.Quantity),
                    TotalAmount = g.Sum(x => x.Total)
                })
                .OrderByDescending(x => x.Date)
                .ThenByDescending(x => x.Date)
                .ToList();
            return Ok(grouped);


        }

        [HttpPut("{Id}")]
        public async Task<IActionResult> update(int id,Sale s)
        {
            var old=await contaxt.Sale.FindAsync(id);
            if(old==null)
            {
                return NotFound("sale not found");

            }
            old.Date=s.Date;
            old.Total=s.Total;
            old.CustomerId = s.CustomerId;
            await contaxt.SaveChangesAsync();
            return Ok("update is done");
        }

        [HttpDelete("{billId}")]
        public async Task<IActionResult> delete(string billId)
        {
            var t = await contaxt.Sale.Where(s => s.BillId == billId).ToListAsync();
            if (t.Count == 0) return NotFound();
        

            contaxt.Sale.RemoveRange(t);
            await contaxt.SaveChangesAsync();
            return NoContent();




        }








































    }
}

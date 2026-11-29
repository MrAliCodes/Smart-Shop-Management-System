using System.Security.Cryptography.Pkcs;

namespace ShopAPI.Models
{
    public class SaleGroupDto
    {
        public int CustomerId { get; set; }
        public string CustomerName { get; set; }
        public DateTime Date { get; set; }
        public string PaymentMethod { get; set; }
        public List<string> Products { get; set; }
        public int TotalQuantity { get; set; }
        public decimal TotalAmount { get; set; }
        public String BillId { get; set; } = "";










    }
}

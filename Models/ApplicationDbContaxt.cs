using Microsoft.EntityFrameworkCore;

namespace ShopAPI.Models
{
    public class ApplicationDbContaxt : DbContext
    {
        public ApplicationDbContaxt(DbContextOptions<ApplicationDbContaxt> options) : base(options)
        {

        }


        public DbSet<Product> Products { get; set; }
        public DbSet<Category> Categories { get; set; }
        public DbSet<Customer> Customers { get; set; }
        public DbSet<Sale> Sale { get; set; }
        public DbSet<User> Users { get; set; }

     



    }

}

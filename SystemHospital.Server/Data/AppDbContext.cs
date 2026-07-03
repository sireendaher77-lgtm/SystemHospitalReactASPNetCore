using Microsoft.EntityFrameworkCore;
using SystemHospital.Server.Models;

namespace SystemHospital.Server.Data
{
    public class AppDbContext: DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)

        {
        }
        public DbSet<Doctor> Doctors { get; set; }

        public DbSet<Patient> Patients { get; set; }

        public DbSet<Department> Departments { get; set; }

        public DbSet<Appointment> Appointments { get; set; }

        public DbSet<Bill> Bills { get; set; }
        public DbSet<Prescription> Prescriptions { get; set; }

        public DbSet<ApplicationUser> ApplicationUsers { get; set; }
    }
}

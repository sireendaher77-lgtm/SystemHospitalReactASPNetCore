using System.ComponentModel.DataAnnotations;

namespace SystemHospital.Server.Models
{
    public class Patient
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        public int Age { get; set; }

        public string Gender { get; set; }

        public string Phone { get; set; }

        public string Address { get; set; }
        public string? ImageUrl { get; set; }
    }
}

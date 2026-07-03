using System.ComponentModel.DataAnnotations;

namespace SystemHospital.Server.Models
{
    public class Department
    {
        public int Id { get; set; }

        public string details {  get; set; }
        [Required]
        [MaxLength(100)]

        public string Name { get; set; }
    }
}

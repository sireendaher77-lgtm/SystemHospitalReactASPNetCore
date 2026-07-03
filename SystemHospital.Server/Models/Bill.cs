using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SystemHospital.Server.Models
{
    public class Bill
    {
        public int Id { get; set; }

        [Required]
        public float Amount { get; set; }

        public DateTime BillDate { get; set; }

        [ForeignKey("Patient")]
        public int PatientId { get; set; }

        public Patient? Patient { get; set; }
    }
}

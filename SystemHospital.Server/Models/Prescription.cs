using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SystemHospital.Server.Models
{
    public class Prescription
    {
        public int Id { get; set; }

        [Required]
        public string? MedicineName { get; set; }

        public string? Dosage { get; set; }

        [ForeignKey("Patient")]
        public int PatientId { get; set; }

        public Patient? Patient { get; set; }
    }
}

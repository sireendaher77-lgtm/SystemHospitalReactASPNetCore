using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SystemHospital.Server.Data;
using SystemHospital.Server.Models;

namespace SystemHospital.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BillsController : ControllerBase
    {
        private readonly AppDbContext _context;

    public BillsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetBills()
        {
            try
            {
                var bills = await _context.Bills.ToListAsync();
                return Ok(bills);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetBill(int id)
        {
            try
            {
                var bill = await _context.Bills.FindAsync(id);

                if (bill == null)
                {
                    return NotFound("Bill Not Found");
                }

                return Ok(bill);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [Authorize]
        [HttpPost]
        public async Task<IActionResult> CreateBill(Bill bill)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                bill.Patient = null;

                await _context.Bills.AddAsync(bill);
                await _context.SaveChangesAsync();

                return Ok(bill);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [Authorize]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateBill(int id, Bill bill)
        {
            try
            {
                if (id != bill.Id)
                {
                    return BadRequest("Bill Id Mismatch");
                }

                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                bill.Patient = null;

                _context.Entry(bill).State = EntityState.Modified;

                await _context.SaveChangesAsync();

                return Ok(bill);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [Authorize]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBill(int id)
        {
            try
            {
                var bill = await _context.Bills.FindAsync(id);

                if (bill == null)
                {
                    return NotFound("Bill Not Found");
                }

                _context.Bills.Remove(bill);

                await _context.SaveChangesAsync();

                return Ok("Bill Deleted Successfully");
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }

}

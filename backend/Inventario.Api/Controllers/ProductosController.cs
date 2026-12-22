using Inventario.Api.DTOs;
using Inventario.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace Inventario.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductosController : ControllerBase
{
    private readonly IProductoService _service;

    public ProductosController(IProductoService service) => _service = service;

    [HttpGet]
    public async Task<ActionResult<List<ProductoDto>>> GetAll(
        [FromQuery] string? buscar,
        [FromQuery] int? categoriaId,
        CancellationToken ct) =>
        Ok(await _service.GetAllAsync(buscar, categoriaId, ct));

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ProductoDto>> GetById(int id, CancellationToken ct)
    {
        var item = await _service.GetByIdAsync(id, ct);
        return item is null ? NotFound() : Ok(item);
    }

    [HttpPost]
    public async Task<ActionResult<ProductoDto>> Create([FromBody] ProductoCreateDto dto, CancellationToken ct)
    {
        var (ok, error, data) = await _service.CreateAsync(dto, ct);
        if (!ok) return BadRequest(new { message = error });
        return CreatedAtAction(nameof(GetById), new { id = data!.Id }, data);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<ProductoDto>> Update(int id, [FromBody] ProductoUpdateDto dto, CancellationToken ct)
    {
        var (ok, error, data) = await _service.UpdateAsync(id, dto, ct);
        if (!ok) return error == "Producto no encontrado." ? NotFound() : BadRequest(new { message = error });
        return Ok(data);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken ct) =>
        await _service.DeleteAsync(id, ct) ? NoContent() : NotFound();
}
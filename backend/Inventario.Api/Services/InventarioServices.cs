using Inventario.Api.DTOs;
using Inventario.Api.Models;
using Inventario.Api.Repositories;

namespace Inventario.Api.Services;

public class CategoriaService : ICategoriaService
{
    private readonly ICategoriaRepository _repo;

    public CategoriaService(ICategoriaRepository repo) => _repo = repo;

    public async Task<List<CategoriaDto>> GetAllAsync(CancellationToken ct = default)
    {
        var items = await _repo.GetAllAsync(ct);
        return items.Select(c => new CategoriaDto(c.Id, c.Nombre)).ToList();
    }
}

public class ProductoService : IProductoService
{
    private readonly IProductoRepository _productos;
    private readonly ICategoriaRepository _categorias;

    public ProductoService(IProductoRepository productos, ICategoriaRepository categorias)
    {
        _productos = productos;
        _categorias = categorias;
    }

    public async Task<List<ProductoDto>> GetAllAsync(string? buscar, int? categoriaId, CancellationToken ct = default)
    {
        var items = await _productos.GetAllAsync(buscar, categoriaId, ct);
        return items.Select(MapToDto).ToList();
    }

    public async Task<ProductoDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var entity = await _productos.GetByIdAsync(id, ct);
        return entity is null ? null : MapToDto(entity);
    }

    public async Task<(bool ok, string? error, ProductoDto? data)> CreateAsync(ProductoCreateDto dto, CancellationToken ct = default)
    {
        if (!await _categorias.ExistsAsync(dto.CategoriaId, ct))
            return (false, "La categoría indicada no existe.", null);

        var entity = new Producto
        {
            Nombre = dto.Nombre.Trim(),
            Descripcion = string.IsNullOrWhiteSpace(dto.Descripcion) ? null : dto.Descripcion.Trim(),
            Precio = dto.Precio,
            Stock = dto.Stock,
            CategoriaId = dto.CategoriaId,
            FechaCreacion = DateTime.UtcNow
        };

        var created = await _productos.AddAsync(entity, ct);
        return (true, null, MapToDto(created));
    }

    public async Task<(bool ok, string? error, ProductoDto? data)> UpdateAsync(int id, ProductoUpdateDto dto, CancellationToken ct = default)
    {
        var entity = await _productos.GetByIdAsync(id, ct);
        if (entity is null)
            return (false, "Producto no encontrado.", null);

        if (!await _categorias.ExistsAsync(dto.CategoriaId, ct))
            return (false, "La categoría indicada no existe.", null);

        entity.Nombre = dto.Nombre.Trim();
        entity.Descripcion = string.IsNullOrWhiteSpace(dto.Descripcion) ? null : dto.Descripcion.Trim();
        entity.Precio = dto.Precio;
        entity.Stock = dto.Stock;
        entity.CategoriaId = dto.CategoriaId;

        await _productos.UpdateAsync(entity, ct);
        var updated = await _productos.GetByIdAsync(id, ct);
        return (true, null, updated is null ? null : MapToDto(updated));
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken ct = default)
    {
        var entity = await _productos.GetByIdAsync(id, ct);
        if (entity is null) return false;

        await _productos.DeleteAsync(entity, ct);
        return true;
    }

    private static ProductoDto MapToDto(Producto p) => new(
        p.Id,
        p.Nombre,
        p.Descripcion,
        p.Precio,
        p.Stock,
        p.CategoriaId,
        p.Categoria?.Nombre ?? string.Empty,
        p.FechaCreacion
    );
}
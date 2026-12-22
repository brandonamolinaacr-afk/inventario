using Inventario.Api.DTOs;

namespace Inventario.Api.Services;

public interface ICategoriaService
{
    Task<List<CategoriaDto>> GetAllAsync(CancellationToken ct = default);
}

public interface IProductoService
{
    Task<List<ProductoDto>> GetAllAsync(string? buscar, int? categoriaId, CancellationToken ct = default);
    Task<ProductoDto?> GetByIdAsync(int id, CancellationToken ct = default);
    Task<(bool ok, string? error, ProductoDto? data)> CreateAsync(ProductoCreateDto dto, CancellationToken ct = default);
    Task<(bool ok, string? error, ProductoDto? data)> UpdateAsync(int id, ProductoUpdateDto dto, CancellationToken ct = default);
    Task<bool> DeleteAsync(int id, CancellationToken ct = default);
}

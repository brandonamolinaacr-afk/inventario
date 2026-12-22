using Inventario.Api.Models;

namespace Inventario.Api.Repositories;

public interface IProductoRepository
{
    Task<List<Producto>> GetAllAsync(string? buscar, int? categoriaId, CancellationToken ct = default);
    Task<Producto?> GetByIdAsync(int id, CancellationToken ct = default);
    Task<Producto> AddAsync(Producto producto, CancellationToken ct = default);
    Task UpdateAsync(Producto producto, CancellationToken ct = default);
    Task DeleteAsync(Producto producto, CancellationToken ct = default);
}
using Inventario.Api.Data;
using Inventario.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Inventario.Api.Repositories;

public class ProductoRepository : IProductoRepository
{
    private readonly AppDbContext _db;

    public ProductoRepository(AppDbContext db) => _db = db;

    public async Task<List<Producto>> GetAllAsync(string? buscar, int? categoriaId, CancellationToken ct = default)
    {
        var query = _db.Productos
            .AsNoTracking()
            .Include(p => p.Categoria)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(buscar))
        {
            var term = buscar.Trim();
            query = query.Where(p =>
                p.Nombre.Contains(term) ||
                (p.Descripcion != null && p.Descripcion.Contains(term)));
        }

        if (categoriaId.HasValue && categoriaId.Value > 0)
            query = query.Where(p => p.CategoriaId == categoriaId.Value);

        return await query.OrderByDescending(p => p.Id).ToListAsync(ct);
    }

    public Task<Producto?> GetByIdAsync(int id, CancellationToken ct = default) =>
        _db.Productos.Include(p => p.Categoria).FirstOrDefaultAsync(p => p.Id == id, ct);

    public async Task<Producto> AddAsync(Producto producto, CancellationToken ct = default)
    {
        _db.Productos.Add(producto);
        await _db.SaveChangesAsync(ct);
        return (await GetByIdAsync(producto.Id, ct))!;
    }

    public async Task UpdateAsync(Producto producto, CancellationToken ct = default)
    {
        _db.Productos.Update(producto);
        await _db.SaveChangesAsync(ct);
    }

    public async Task DeleteAsync(Producto producto, CancellationToken ct = default)
    {
        _db.Productos.Remove(producto);
        await _db.SaveChangesAsync(ct);
    }
}
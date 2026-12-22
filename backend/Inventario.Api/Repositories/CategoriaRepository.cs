using Inventario.Api.Data;
using Inventario.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Inventario.Api.Repositories;

public class CategoriaRepository : ICategoriaRepository
{
    private readonly AppDbContext _db;

    public CategoriaRepository(AppDbContext db) => _db = db;

    public Task<List<Categoria>> GetAllAsync(CancellationToken ct = default) =>
        _db.Categorias.AsNoTracking().OrderBy(c => c.Nombre).ToListAsync(ct);

    public Task<bool> ExistsAsync(int id, CancellationToken ct = default) =>
        _db.Categorias.AnyAsync(c => c.Id == id, ct);
}
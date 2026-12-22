using Inventario.Api.Models;

namespace Inventario.Api.Repositories;

public interface ICategoriaRepository
{
    Task<List<Categoria>> GetAllAsync(CancellationToken ct = default);
    Task<bool> ExistsAsync(int id, CancellationToken ct = default);
}
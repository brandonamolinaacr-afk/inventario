using System.ComponentModel.DataAnnotations;

namespace Inventario.Api.DTOs;

public record ProductoDto(
    int Id,
    string Nombre,
    string? Descripcion,
    decimal Precio,
    int Stock,
    int CategoriaId,
    string CategoriaNombre,
    DateTime FechaCreacion
);

public class ProductoCreateDto
{
    [Required, StringLength(120, MinimumLength = 1)]
    public string Nombre { get; set; } = string.Empty;

    [StringLength(500)]
    public string? Descripcion { get; set; }

    [Range(0, double.MaxValue)]
    public decimal Precio { get; set; }

    [Range(0, int.MaxValue)]
    public int Stock { get; set; }

    [Range(1, int.MaxValue)]
    public int CategoriaId { get; set; }
}

public class ProductoUpdateDto : ProductoCreateDto
{
}
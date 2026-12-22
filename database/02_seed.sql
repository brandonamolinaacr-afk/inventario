USE InventarioDb;
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Categorias)
BEGIN
    INSERT INTO dbo.Categorias (Nombre)
    VALUES
        (N'Electrónica'),
        (N'Hogar'),
        (N'Papelería'),
        (N'Deportes');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Productos)
BEGIN
    INSERT INTO dbo.Productos (Nombre, Descripcion, Precio, Stock, CategoriaId)
    SELECT v.Nombre, v.Descripcion, v.Precio, v.Stock, c.Id
    FROM (VALUES
        (N'Auriculares Bluetooth', N'Inalámbricos con cancelación de ruido', 45000.00, 25, N'Electrónica'),
        (N'Teclado mecánico', N'Switches rojos, layout español', 38500.00, 12, N'Electrónica'),
        (N'Lámpara de escritorio', N'LED regulable con puerto USB', 15900.00, 3, N'Hogar'),
        (N'Set de sartenes', N'Tres piezas antiadherentes', 27800.00, 8, N'Hogar'),
        (N'Cuaderno profesional', N'Pasta dura, 200 hojas', 3500.00, 60, N'Papelería'),
        (N'Marcadores permanentes', N'Caja de 12 colores', 6200.00, 4, N'Papelería'),
        (N'Balón de fútbol', N'Tamaño 5, cosido a máquina', 14500.00, 18, N'Deportes'),
        (N'Cuerda para saltar', N'Ajustable con rodamientos', 4800.00, 0, N'Deportes')
    ) AS v (Nombre, Descripcion, Precio, Stock, Categoria)
    INNER JOIN dbo.Categorias AS c ON c.Nombre = v.Categoria;
END
GO
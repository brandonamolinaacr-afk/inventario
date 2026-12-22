USE master;
GO

IF DB_ID(N'InventarioDb') IS NULL
BEGIN
    CREATE DATABASE InventarioDb;
END
GO

USE InventarioDb;
GO

IF OBJECT_ID(N'dbo.Categorias', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Categorias
    (
        Id INT IDENTITY(1,1) NOT NULL,
        Nombre NVARCHAR(80) NOT NULL,
        CONSTRAINT PK_Categorias PRIMARY KEY (Id),
        CONSTRAINT UQ_Categorias_Nombre UNIQUE (Nombre)
    );
END
GO

IF OBJECT_ID(N'dbo.Productos', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Productos
    (
        Id INT IDENTITY(1,1) NOT NULL,
        Nombre NVARCHAR(120) NOT NULL,
        Descripcion NVARCHAR(500) NULL,
        Precio DECIMAL(18,2) NOT NULL,
        Stock INT NOT NULL CONSTRAINT DF_Productos_Stock DEFAULT (0),
        CategoriaId INT NOT NULL,
        FechaCreacion DATETIME2(0) NOT NULL CONSTRAINT DF_Productos_Fecha DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT PK_Productos PRIMARY KEY (Id),
        CONSTRAINT CK_Productos_Precio CHECK (Precio >= 0),
        CONSTRAINT CK_Productos_Stock CHECK (Stock >= 0),
        CONSTRAINT FK_Productos_Categorias FOREIGN KEY (CategoriaId)
            REFERENCES dbo.Categorias (Id)
    );

    CREATE INDEX IX_Productos_CategoriaId ON dbo.Productos (CategoriaId);
END
GO
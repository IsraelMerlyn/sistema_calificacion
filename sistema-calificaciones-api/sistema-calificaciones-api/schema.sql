USE BD_CALIFICACIONES;
-- 1. DOCENTES Y MATERIAS
CREATE TABLE Docentes
(
    id_docente INT PRIMARY KEY IDENTITY(1,1),
    nombre NVARCHAR(100)
);

CREATE TABLE Materias
(
    id_materia INT PRIMARY KEY IDENTITY(1,1),
    nombre NVARCHAR(100),
    id_docente INT FOREIGN KEY REFERENCES Docentes(id_docente)
);

-- 2. ALUMNOS E INSCRIPCIONES (La carga del Excel)
CREATE TABLE Alumnos
(
    id_alumno INT PRIMARY KEY IDENTITY(1,1),
    matricula NVARCHAR(50) UNIQUE,
    nombre_completo NVARCHAR(200)
);

CREATE TABLE Inscripciones
(
    id_inscripcion INT PRIMARY KEY IDENTITY(1,1),
    id_materia INT FOREIGN KEY REFERENCES Materias(id_materia),
    id_alumno INT FOREIGN KEY REFERENCES Alumnos(id_alumno)
);

-- 3. ASISTENCIAS
CREATE TABLE Asistencias
(
    id_asistencia INT PRIMARY KEY IDENTITY(1,1),
    id_inscripcion INT FOREIGN KEY REFERENCES Inscripciones(id_inscripcion),
    fecha DATE,
    -- Se manda manual desde Nuxt
    estado NVARCHAR(20)
    -- Presente, Retardo, Falta
);

-- 4. CATEGORÍAS Y SUBCATEGORÍAS (El corazón de tus calificaciones)
-- Ejemplo: "Reportes" (Categoria) -> "Practica 1", "Practica 2" (Subcategoria/Actividad)
CREATE TABLE Categorias
(
    id_categoria INT PRIMARY KEY IDENTITY(1,1),
    id_materia INT FOREIGN KEY REFERENCES Materias(id_materia),
    nombre NVARCHAR(50),
    -- Ej: 'Participación', 'Reportes'
    valor_porcentaje DECIMAL(5,2)
    -- Ej: 30.00 (30%)
);

CREATE TABLE Actividades
(
    id_actividad INT PRIMARY KEY IDENTITY(1,1),
    id_categoria INT FOREIGN KEY REFERENCES Categorias(id_categoria),
    nombre NVARCHAR(100),
    -- Ej: 'Práctica 1', 'Participación 14 Mar'
    fecha_asignacion DATE
);

-- 5. CALIFICACIONES POR ACTIVIDAD
CREATE TABLE Calificaciones
(
    id_calificacion INT PRIMARY KEY IDENTITY(1,1),
    id_inscripcion INT FOREIGN KEY REFERENCES Inscripciones(id_inscripcion),
    id_actividad INT FOREIGN KEY REFERENCES Actividades(id_actividad),
    puntaje DECIMAL(5,2)
    -- Ej: 100, 85, o 1 (para checks de participación)
);


INSERT INTO Docentes
    (nombre)
VALUES
    ('Josue Israel');

DELETE FROM Calificaciones;
DELETE FROM Asistencias;
DELETE FROM Inscripciones;
DELETE FROM Alumnos;

ALTER TABLE Categorias 
ADD porcentaje DECIMAL(5,2) DEFAULT 0;

ALTER TABLE Actividades 
ADD fecha DATE DEFAULT GETDATE();

SELECT TOP 5
    id_inscripcion, id_materia, id_alumno
FROM Inscripciones;
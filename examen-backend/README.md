# Plantilla examen TP2 (Node + Express en capas)

Flujo: routes -> controllers -> (factories) -> usecases -> models / DAOs / services

Dependencias: usecases y models NO importan express ni DAOs concretos.
Los usecases reciben DAOs/servicios por constructor; las factories los arman.

## Para adaptar a otro dominio (ej. biblioteca)
1. models/Sensor.js        -> models/Libro.js  (validación + reglas en el modelo)
2. dao/SensorDAO.js        -> dao/LibroDAO.js  (Map en memoria)
3. usecases/*              -> un caso de uso por acción (PrestarLibro, ListarLibros...)
4. factories/*             -> registrar los nuevos DAOs y usecases
5. controllers + routes    -> un par por recurso (/libros, /prestamos)

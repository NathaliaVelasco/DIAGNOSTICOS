-- El Árbol · esquema en Supabase (proyecto expreso-de-la-salud)
-- Tablas: arbol_empresas (código, nombre, clave cifrada) y arbol_respuestas (sin datos personales; solo fecha, sin hora).
-- Acceso público solo por funciones: arbol_empresa (nombre), arbol_enviar (guardar), arbol_resultados (leer con clave).

-- Crear una empresa nueva (ejecutar en el SQL Editor de Supabase; cambia código, nombre y clave):
insert into public.arbol_empresas (codigo, nombre, clave_hash)
values ('ACME', 'Nombre de la empresa', extensions.crypt('clave-segura-aqui', extensions.gen_salt('bf')));

-- Cerrar la encuesta de una empresa (deja de recibir respuestas; los resultados siguen disponibles):
-- update public.arbol_empresas set activa = false where codigo = 'ACME';

-- Borrar las respuestas de prueba de la empresa DEMO:
-- delete from public.arbol_respuestas where empresa = 'DEMO';

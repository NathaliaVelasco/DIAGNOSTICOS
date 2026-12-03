# El Árbol · Diagnóstico de clima y cultura organizacional

Herramienta de Simoné para medir el clima laboral de forma anónima, con la metáfora del árbol:
Raíces, Tronco, Hojas, Parásitos, Águila (liderazgo), Savia (carga y bienestar), Habitantes (animal y color) y Frutos.

## Páginas

| Página | Para quién | Enlace |
| --- | --- | --- |
| Encuesta | Empleados de la empresa cliente | `https://nathaliavelasco.github.io/diagnosticos/?e=CODIGO&m=base` |
| Resultados | Simoné y el cliente (con clave) | `https://nathaliavelasco.github.io/diagnosticos/resultados.html` |

- `e` = código de la empresa. `m` = medición: `base` (inicial), `6m` o `13m` (seguimientos).
- Sin datos personales: solo rol, proceso, rango de nacimiento (generación) y rango de antigüedad.
- Los resultados de cualquier grupo con menos de 5 respuestas no se muestran.

## Archivos

- `instrumento.js` — todas las preguntas. Cambia aquí y se actualizan encuesta y tablero.
- `config.js` — conexión con Supabase (clave pública de solo envío).
- `index.html` — encuesta. `resultados.html` — tablero.
- `sql/esquema.sql` — cómo crear una empresa nueva o cerrar una encuesta.

## Lectura de índices

Índice Águila, Savia y Frutos = % de respuestas 4 o 5. Menos de 60%: prioridad · 60–74%: atención · 75% o más: fortaleza.
Recomendación = % de 9–10 menos % de 0–6. Agotamiento = % de "Con frecuencia" + "Siempre" (alerta por encima de 30%).

/* Conexión con la base de datos (Supabase, proyecto expreso-de-la-salud).
   La clave "anon" es pública por diseño: solo permite enviar respuestas y,
   con la clave de cada empresa, leer sus resultados. No da acceso a las tablas. */
window.ARBOL_CFG = {
  url: 'https://swknljzpclpnasyuswcd.supabase.co',
  key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN3a25sanpwY2xwbmFzeXVzd2NkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUwOTYwNTMsImV4cCI6MjExMDY3MjA1M30.oUMruY7wWsBh9zdJgTqgcgfjC5fo5vMpuDmkocUUS58',
  minimoGrupo: 5
};
window.arbolRPC = async function (fn, args) {
  const c = window.ARBOL_CFG;
  const r = await fetch(c.url + '/rest/v1/rpc/' + fn, {
    method: 'POST',
    headers: { apikey: c.key, Authorization: 'Bearer ' + c.key, 'Content-Type': 'application/json' },
    body: JSON.stringify(args)
  });
  const txt = await r.text();
  let data = null; try { data = JSON.parse(txt); } catch (e) { data = txt; }
  if (!r.ok) throw new Error((data && data.message) || ('Error ' + r.status));
  return data;
};

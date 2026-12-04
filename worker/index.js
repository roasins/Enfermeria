// Worker: el sitio sale de los archivos estáticos (assets); el cron diario evita que Supabase se pause.
export default {
  async scheduled(_evento, env) {
    const url = (env.VITE_SUPABASE_URL ?? '').trim().replace(/\/+$/, '')
    const clave = (env.VITE_SUPABASE_PUBLISHABLE_KEY ?? '').trim()
    if (!url || !clave) {
      console.error('keep-alive: faltan VITE_SUPABASE_URL o VITE_SUPABASE_PUBLISHABLE_KEY en el Worker')
      return
    }
    const r = await fetch(`${url}/rest/v1/rpc/ping`, {
      method: 'POST',
      headers: { apikey: clave, Authorization: `Bearer ${clave}`, 'Content-Type': 'application/json' },
      body: '{}',
    })
    console.log(`keep-alive: ${r.status}`)
  },
}

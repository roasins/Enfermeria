const ZONA = 'America/Santiago'
const fFecha = new Intl.DateTimeFormat('es-CL', { timeZone: ZONA, day: '2-digit', month: '2-digit', year: 'numeric' })
const fLarga = new Intl.DateTimeFormat('es-CL', { timeZone: ZONA, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const fLargaUtc = new Intl.DateTimeFormat('es-CL', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const fHora = new Intl.DateTimeFormat('es-CL', { timeZone: ZONA, hour: '2-digit', minute: '2-digit' })

const SOLO_FECHA = /^(\d{4})-(\d{2})-(\d{2})$/

/** 14-11-2026. Acepta fecha sola (aaaa-mm-dd, sin cambiar de día) o fecha y hora. */
export const fecha = (d: string | Date) => {
  const m = typeof d === 'string' ? SOLO_FECHA.exec(d) : null
  return m ? `${m[3]}-${m[2]}-${m[1]}` : fFecha.format(new Date(d))
}
/** sábado, 14 de noviembre de 2026 */
export const fechaLarga = (d: string | Date) => {
  const m = typeof d === 'string' ? SOLO_FECHA.exec(d) : null
  return m ? fLargaUtc.format(new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12))) : fLarga.format(new Date(d))
}
/** Hoy en Chile, como aaaa-mm-dd. */
export const hoyChile = (d: Date = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: ZONA, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d)
export const hora = (d: string | Date) => fHora.format(new Date(d))

/** Mensaje legible a partir de un error de Supabase o de red. */
export function mensajeError(e: unknown): string {
  const m = (e as { message?: string })?.message ?? String(e)
  if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return 'Sin conexión. Revisa tu internet e inténtalo de nuevo.'
  if (/row-level security|permission denied/i.test(m)) return 'No tienes permiso para hacer esto.'
  return m
}


import { supabase } from './supabase'

export async function esAdministrador(usuarioId) {
  const { data, error } = await supabase
    .from('administradores')
    .select('usuario_id')
    .eq('usuario_id', usuarioId)
    .maybeSingle()

  if (error) {
    throw error
  }

  return Boolean(data)
}

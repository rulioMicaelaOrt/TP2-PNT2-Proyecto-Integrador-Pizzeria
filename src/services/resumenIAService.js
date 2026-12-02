import { supabase } from "./supabase";

export async function generarResumenIA(estadisticas) {
  const { data, error } = await supabase.functions.invoke(
    "resumen-dashboard",
    {
      body: { estadisticas },
    },
  );

  if (error) throw error;

  return data.resumen;
}
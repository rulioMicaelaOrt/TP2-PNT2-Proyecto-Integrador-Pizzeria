
import { supabase } from './supabase'

// Obtener todas las estadísticas del Dashboard
export async function obtenerEstadisticasDashboard() {
  try {
    // Ejecutamos las consultas en paralelo
    const [
      pedidos,
      clientes,
      productos
    ] = await Promise.all([
      obtenerPedidos(),
      obtenerTotalClientes(),
      obtenerProductosActivos()
    ])

    // Calcular estadísticas generales
    const totalPedidos = pedidos.length

    const ventasTotales = pedidos.reduce((acumulador, pedido) => {
      return acumulador + Number(pedido.total || 0)
    }, 0)

    // Calcular ventas por mes
    const ventasPorMes = calcularVentasPorMes(pedidos)

    // Calcular productos más vendidos
    const productosMasVendidos = calcularProductosMasVendidos(pedidos)

    // Obtener los últimos pedidos
    const pedidosRecientes = pedidos
      .slice(0, 10)
      .map(pedido => ({
        ...pedido,
        clienteNombre: pedido.clientes?.nombre || 'Cliente no encontrado'
      }))

    return {
      totalPedidos,
      ventasTotales,
      totalClientes: clientes,
      productosActivos: productos,
      ventasPorMes,
      productosMasVendidos,
      pedidosRecientes
    }

  } catch (error) {
    console.error('Error al obtener estadísticas:', error)
    throw error
  }
}


// Consultar todos los pedidos
async function obtenerPedidos() {
  const { data, error } = await supabase
    .from('pedidos')
    .select(`
      id,
      created_at,
      cliente_id,
      total,
      items,
      clientes (
        nombre
      )
    `)
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return data || []
}


// Contar clientes registrados
async function obtenerTotalClientes() {
  const { count, error } = await supabase
    .from('clientes')
    .select('*', { count: 'exact', head: true })

  if (error) {
    throw error
  }

  return count || 0
}


// Contar productos activos
async function obtenerProductosActivos() {
  const { count, error } = await supabase
    .from('productos')
    .select('*', { count: 'exact', head: true })
    .eq('activo', true)

  if (error) {
    throw error
  }

  return count || 0
}


// Calcular las ventas agrupadas por mes

function calcularVentasPorMes(pedidos) {
  const meses = new Map();

  pedidos.forEach((pedido) => {
    const fecha = new Date(pedido.created_at);

    const anio = fecha.getFullYear();
    const mes = fecha.getMonth();

    const clave = `${anio}-${mes}`;
    const venta = Number(pedido.total || 0);

    if (meses.has(clave)) {
      meses.set(clave, meses.get(clave) + venta);
    } else {
      meses.set(clave, venta);
    }
  });

  return Array.from(meses.entries())
    .sort(([claveA], [claveB]) => {
      const [anioA, mesA] = claveA.split("-").map(Number);
      const [anioB, mesB] = claveB.split("-").map(Number);

      return anioA - anioB || mesA - mesB;
    })
    .map(([clave, total]) => {
      const [anio, mes] = clave.split("-").map(Number);

      return {
        mes: new Date(anio, mes, 1).toLocaleDateString("es-AR", {
          month: "short",
          year: "numeric",
        }),
        total,
      };
    });
}



// Calcular los productos más vendidos
function calcularProductosMasVendidos(pedidos) {
  const productos = new Map()

  pedidos.forEach(pedido => {
    const items = Array.isArray(pedido.items) ? pedido.items : []

    items.forEach(item => {
      const identificador = item.id ?? item.nombre

      if (!identificador) return

      const nombre = item.nombre || 'Producto sin nombre'
      const cantidad = Number(item.cantidad || 0)

      if (productos.has(identificador)) {
        productos.get(identificador).cantidad += cantidad
      } else {
        productos.set(identificador, {
          nombre,
          cantidad
        })
      }
    })
  })

  return Array.from(productos.values())
    .sort((a, b) => b.cantidad - a.cantidad)
    .slice(0, 5)
}

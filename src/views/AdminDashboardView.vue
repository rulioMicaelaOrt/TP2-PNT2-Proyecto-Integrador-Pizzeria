<script setup>
import { ref, computed, onMounted } from "vue";
import { obtenerEstadisticasDashboard } from "../services/estadisticasService";
import { generarResumenIA } from "../services/resumenIAService";
import { marked } from "marked";

import { Bar, Doughnut } from "vue-chartjs";

import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
} from "chart.js";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
);

// Estado de la vista
const cargando = ref(true);
const error = ref(null);
const generandoResumen = ref(false);
const resumenIA = ref("");
const errorResumenIA = ref(null);

const estadisticas = ref({
  totalPedidos: 0,
  ventasTotales: 0,
  totalClientes: 0,
  productosActivos: 0,
  ventasPorMes: [],
  productosMasVendidos: [],
  pedidosRecientes: [],
});

// Formatear precios
function formatoPrecio(precio) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(precio || 0);
}

// Formatear fechas
function formatoFecha(fecha) {
  return new Date(fecha).toLocaleDateString("es-AR");
}

// Cargar estadísticas
async function cargarEstadisticas() {
  try {
    cargando.value = true;
    error.value = null;

    estadisticas.value = await obtenerEstadisticasDashboard();
  } catch (err) {
    console.error("Error al cargar el dashboard:", err);
    error.value = "No se pudieron cargar las estadísticas.";
  } finally {
    cargando.value = false;
  }
}

// Datos del gráfico de ventas
const datosVentas = computed(() => ({
  labels: estadisticas.value.ventasPorMes.map((item) => item.mes),

  datasets: [
    {
      label: "Ventas",
      data: estadisticas.value.ventasPorMes.map((item) => item.total),
      backgroundColor: "#d97745",
      borderRadius: 6,
    },
  ],
}));

// Opciones del gráfico de ventas
const opcionesVentas = {
  responsive: true,
  maintainAspectRatio: false,

  plugins: {
    legend: {
      display: false,
    },

    tooltip: {
      callbacks: {
        label: (context) => formatoPrecio(context.raw),
      },
    },
  },

  scales: {
    y: {
      beginAtZero: true,

      ticks: {
        callback: (value) => formatoPrecio(value),
      },
    },
  },
};

// Datos del gráfico de productos más vendidos
const datosProductos = computed(() => ({
  labels: estadisticas.value.productosMasVendidos.map(
    (producto) => producto.nombre,
  ),

  datasets: [
    {
      data: estadisticas.value.productosMasVendidos.map(
        (producto) => producto.cantidad,
      ),

      backgroundColor: ["#d97745", "#eab676", "#769b83", "#8b91b5", "#c47d91"],

      borderWidth: 0,
    },
  ],
}));

// Opciones del gráfico de productos
const opcionesProductos = {
  responsive: true,
  maintainAspectRatio: false,

  plugins: {
    legend: {
      position: "bottom",
    },
  },
};
async function solicitarResumenIA() {
  try {
    generandoResumen.value = true;
    errorResumenIA.value = null;
    resumenIA.value = "";

    resumenIA.value = await generarResumenIA({
      totalPedidos: estadisticas.value.totalPedidos,
      ventasTotales: estadisticas.value.ventasTotales,
      totalClientes: estadisticas.value.totalClientes,
      productosActivos: estadisticas.value.productosActivos,
      ventasPorMes: estadisticas.value.ventasPorMes,
      productosMasVendidos: estadisticas.value.productosMasVendidos,
    });
  } catch (err) {
    console.error("Error al generar el resumen:", err);
    errorResumenIA.value =
      "No se pudo generar el análisis. Intentá nuevamente.";
  } finally {
    generandoResumen.value = false;
  }
}

const resumenFormateado = computed(() => {
  return marked.parse(resumenIA.value || "");
});
// Cargar datos cuando se monta la vista
onMounted(() => {
  cargarEstadisticas();
});
</script>

<template>
  <main class="container dashboard-page">
    <header>
      <p>LA MASA · ADMINISTRACIÓN</p>

      <h1>Dashboard</h1>

      <p>Resumen general del funcionamiento de la pizzería.</p>

      <button
        type="button"
        @click="solicitarResumenIA"
        :disabled="generandoResumen || cargando"
      >
        {{
          generandoResumen ? "Generando análisis..." : "Generar análisis con IA"
        }}
      </button>
      <!-- ANÁLISIS GENERADO CON IA -->

<section v-if="generandoResumen || resumenIA || errorResumenIA">
  <h2>Análisis inteligente del negocio</h2>

  <p v-if="generandoResumen">
    Generando análisis con IA. Esto puede tardar unos segundos...
  </p>

  <p v-if="errorResumenIA">
    {{ errorResumenIA }}
  </p>

  <div  v-if="resumenIA"  class="resumen-ia"  v-html="resumenFormateado"></div>
</section>
    </header>

    <!-- ESTADOS DE CARGA Y ERROR -->

    <p v-if="cargando">Cargando estadísticas...</p>

    <p v-else-if="error">
      {{ error }}
    </p>

    <template v-else>
      <!-- ESTADÍSTICAS GENERALES -->

      <section>
        <h2>Resumen general</h2>

        <article>
          <h3>Total de pedidos</h3>
          <p>{{ estadisticas.totalPedidos }}</p>
        </article>

        <article>
          <h3>Ventas totales</h3>
          <p>{{ formatoPrecio(estadisticas.ventasTotales) }}</p>
        </article>

        <article>
          <h3>Clientes registrados</h3>
          <p>{{ estadisticas.totalClientes }}</p>
        </article>

        <article>
          <h3>Productos activos</h3>
          <p>{{ estadisticas.productosActivos }}</p>
        </article>
      </section>

      <!-- GRÁFICO DE VENTAS -->

      <section>
        <h2>Ventas por mes</h2>

        <p>Evolución mensual de las ventas.</p>

        <div style="height: 300px; position: relative">
          <Bar
            v-if="estadisticas.ventasPorMes.length"
            :data="datosVentas"
            :options="opcionesVentas"
          />
        </div>

        <p v-if="!estadisticas.ventasPorMes.length">
          Todavía no hay datos de ventas.
        </p>
      </section>

      <!-- GRÁFICO DE PRODUCTOS -->

      <section>
        <h2>Productos más vendidos</h2>

        <p>Cantidad de unidades vendidas por producto.</p>

        <div style="height: 300px; position: relative">
          <Doughnut
            v-if="estadisticas.productosMasVendidos.length"
            :data="datosProductos"
            :options="opcionesProductos"
          />
        </div>

        <p v-if="!estadisticas.productosMasVendidos.length">
          Todavía no hay productos vendidos.
        </p>
      </section>

      <!-- PEDIDOS RECIENTES -->

      <section>
        <h2>Pedidos recientes</h2>

        <p>Últimos pedidos realizados por los clientes.</p>

        <p>
          Cantidad de pedidos:
          {{ estadisticas.pedidosRecientes.length }}
        </p>

        <table>
          <thead>
            <tr>
              <th>Pedido</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="pedido in estadisticas.pedidosRecientes"
              :key="pedido.id"
            >
              <td>#{{ pedido.id }}</td>

              <td>
                {{ formatoFecha(pedido.created_at) }}
              </td>

              <td>
                {{ pedido.clienteNombre }}
              </td>

              <td>
                {{ formatoPrecio(pedido.total) }}
              </td>
            </tr>

            <tr v-if="!estadisticas.pedidosRecientes.length">
              <td colspan="4">Todavía no hay pedidos registrados.</td>
            </tr>
          </tbody>
        </table>
      </section>
    </template>
  </main>
</template>

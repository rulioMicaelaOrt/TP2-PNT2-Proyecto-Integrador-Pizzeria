<script setup>
import { ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useCarrito } from "../composables/useCarrito";
import { useAuth } from "../composables/useAuth";
import { esAdministrador as consultarAdministrador } from "../services/administradoresService";

const { cantidadTotal } = useCarrito();
const { usuario, cerrarSesionLocal } = useAuth();
const router = useRouter();

const esAdministrador = ref(false);

watch(
  usuario,
  async (nuevoUsuario) => {
    esAdministrador.value = false;

    console.log("Usuario recibido:", nuevoUsuario?.id);

    if (nuevoUsuario) {
      try {
        esAdministrador.value = await consultarAdministrador(nuevoUsuario.id);

        console.log("¿Es administrador?:", esAdministrador.value);
      } catch (error) {
        console.error("Error completo:", error);
      }
    }
  },
  { immediate: true },
);

async function cerrarSesion() {
  try {
    await cerrarSesionLocal();
    await router.push("/login");
  } catch (error) {
    console.error(error);
    alert("No se pudo cerrar la sesión.");
  }
}
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink class="brand" to="/" aria-label="La Masa, ir al inicio">
        <span class="brand-mark">✦</span>
        <span>
          la masa<span class="brand-period">.</span>
          <small>PIZZERÍA ARTESANAL</small>
        </span>
      </RouterLink>

      <nav class="main-nav" aria-label="Navegación principal">
        <RouterLink to="/">Inicio</RouterLink>

        <RouterLink to="/pizzas">Nuestras pizzas</RouterLink>

        <RouterLink to="/carrito">
          Mi pedido
          <span class="cart-icon">🛒</span>
          <span v-if="cantidadTotal > 0" class="cart-count">
            {{ cantidadTotal }}
          </span>
        </RouterLink>
        <RouterLink v-if="usuario" to="/mi-perfil"> Mi perfil </RouterLink>
        <template v-if="esAdministrador">
          <RouterLink to="/admin/dashboard"> Dashboard </RouterLink>
          <RouterLink to="/admin"> Admin. productos </RouterLink>
          <RouterLink to="/admin/clientes"> Admin. clientes </RouterLink>
        </template>
      </nav>

      <div>
        <RouterLink
          v-if="!usuario"
          class="button button-small header-order"
          to="/login"
        >
          Iniciar sesión
        </RouterLink>

        <button
          v-else
          class="button button-small header-order"
          type="button"
          @click="cerrarSesion"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  </header>
</template>

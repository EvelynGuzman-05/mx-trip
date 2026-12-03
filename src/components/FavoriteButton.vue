<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { favorites, initStore, toggleFavorite } from "../stores/catalogStore";

const props = defineProps<{
  destinationId: string;
}>();

const isMounted = ref(false);

const isFavorite = computed(
  () => isMounted.value && favorites.value.includes(props.destinationId)
);

const handleFavoritesUpdated = () => {
  initStore();
};

const handleStorage = (event: StorageEvent) => {
  if (event.key === "destinos_favs_hi") {
    initStore();
  }
};

onMounted(() => {
  initStore();
  isMounted.value = true;
  window.addEventListener("favorites-updated", handleFavoritesUpdated);
  window.addEventListener("storage", handleStorage);
});

onUnmounted(() => {
  window.removeEventListener("favorites-updated", handleFavoritesUpdated);
  window.removeEventListener("storage", handleStorage);
});
</script>

<template>
  <button
    type="button"
    :aria-pressed="isFavorite"
    :aria-label="
      isFavorite
        ? 'Quitar destino de favoritos'
        : 'Guardar destino en favoritos'
    "
    class="bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 self-start sm:self-auto cursor-pointer"
    @click="toggleFavorite(destinationId)"
  >
    <i
      v-if="isFavorite"
      class="fa-solid fa-heart text-red-500"
      aria-hidden="true"
    ></i>
    <i
      v-else
      class="fa-regular fa-heart text-slate-700"
      aria-hidden="true"
    ></i>
    <span>{{ isFavorite ? "En Favoritos" : "Guardar en Favoritos" }}</span>
  </button>
</template>

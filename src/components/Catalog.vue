<script setup lang="ts">
import { computed, onMounted, onUnmounted, watch } from "vue";
import { ITEMS_PER_PAGE } from "../data/data";
import {
  currentCategory,
  currentPage,
  filteredDestinations,
  initStore,
  resetCatalogFilters,
  showingFavoritesOnly,
  toggleFavoritesView,
} from "../stores/catalogStore";
import DestinationCard from "./DestinationCard.vue";
import PaginationControls from "./PaginationControls.vue";

const totalPages = computed(() =>
  Math.ceil(filteredDestinations.value.length / ITEMS_PER_PAGE)
);

const paginatedDestinations = computed(() => {
  const start = (currentPage.value - 1) * ITEMS_PER_PAGE;
  return filteredDestinations.value.slice(start, start + ITEMS_PER_PAGE);
});

watch([showingFavoritesOnly, currentCategory], () => {
  currentPage.value = 1;
});

watch(totalPages, (nextTotalPages) => {
  if (nextTotalPages === 0) {
    currentPage.value = 1;
  } else if (currentPage.value > nextTotalPages) {
    currentPage.value = nextTotalPages;
  }
});

const scrollToCatalog = () => {
  if (typeof window !== "undefined") {
    window.scrollTo({ top: 300, behavior: "smooth" });
  }
};

const goToPreviousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value -= 1;
    scrollToCatalog();
  }
};

const goToNextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value += 1;
    scrollToCatalog();
  }
};

const handleFavoritesUpdated = () => {
  initStore();
};

const handleViewToggled = (event: Event) => {
  const customEvent = event as CustomEvent<boolean>;
  showingFavoritesOnly.value = customEvent.detail;
};

const handleCategoryChanged = (event: Event) => {
  const customEvent = event as CustomEvent<string>;
  currentCategory.value = customEvent.detail;
};

const handleStorage = (event: StorageEvent) => {
  if (event.key === "destinos_favs_hi") {
    initStore();
  }
};

onMounted(() => {
  initStore();
  resetCatalogFilters();
  const params = new URLSearchParams(window.location.search);
  if (params.get("favoritos") === "1") {
    toggleFavoritesView();
  }

  window.addEventListener("favorites-updated", handleFavoritesUpdated);
  window.addEventListener("toggle-favorites-view", handleViewToggled);
  window.addEventListener("category-changed", handleCategoryChanged);
  window.addEventListener("storage", handleStorage);
});

onUnmounted(() => {
  window.removeEventListener("favorites-updated", handleFavoritesUpdated);
  window.removeEventListener("toggle-favorites-view", handleViewToggled);
  window.removeEventListener("category-changed", handleCategoryChanged);
  window.removeEventListener("storage", handleStorage);
});
</script>

<template>
  <section aria-label="Catálogo de destinos" class="relative">
    <div v-if="totalPages > 0" class="space-y-8">
      <div
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <DestinationCard
          v-for="destination in paginatedDestinations"
          :key="destination.id"
          :destination="destination"
        />
      </div>

      <PaginationControls
        :current-page="currentPage"
        :total-pages="totalPages"
        @previous="goToPreviousPage"
        @next="goToNextPage"
      />
    </div>
    <div aria-live="polite">
      <slot v-if="totalPages === 0" name="empty" />
    </div>
  </section>
</template>

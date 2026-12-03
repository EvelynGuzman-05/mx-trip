import { computed, ref, watch } from "vue";
import { destinationsData } from "../data/data";

export const searchQuery = ref("");
export const currentCategory = ref<string>("all");
export const favorites = ref<string[]>([]);
export const showingFavoritesOnly = ref<boolean>(false);
export const currentPage = ref(1);

export function clearSearchQuery(): void {
  searchQuery.value = "";
  currentPage.value = 1;
}

export const filteredDestinations = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  return destinationsData.filter((destination) => {
    if (showingFavoritesOnly.value) {
      if (!favorites.value.includes(destination.id)) {
        return false;
      }
    } else if (
      currentCategory.value !== "all" &&
      destination.category !== currentCategory.value
    ) {
      return false;
    }

    return (
      query === "" ||
      destination.title.toLowerCase().includes(query) ||
      destination.location.toLowerCase().includes(query) ||
      destination.categoryName.toLowerCase().includes(query)
    );
  });
});

watch(searchQuery, () => {
  currentPage.value = 1;
});

export function initStore(): void {
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem("destinos_favs_hi");
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      favorites.value = Array.isArray(parsed)
        ? Array.from(new Set(parsed.filter((item): item is string => typeof item === "string")))
        : [];
    } catch {
      favorites.value = [];
    }
  }
}

export function setCategory(categoryId: string): void {
  currentCategory.value = categoryId;
  showingFavoritesOnly.value = false;
  searchQuery.value = "";
  currentPage.value = 1;
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("category-changed", { detail: categoryId })
    );
    window.dispatchEvent(
      new CustomEvent("toggle-favorites-view", { detail: false })
    );
  }
}

export function toggleFavorite(id: string): void {
  const index = favorites.value.indexOf(id);
  const wasFavorite = index > -1;
  if (wasFavorite) {
    favorites.value.splice(index, 1);
  } else {
    favorites.value.push(id);
  }

  if (typeof window !== "undefined") {
    localStorage.setItem("destinos_favs_hi", JSON.stringify(favorites.value));
    window.dispatchEvent(
      new CustomEvent("favorites-updated", { detail: favorites.value })
    );
    window.dispatchEvent(
      new CustomEvent("show-toast", {
        detail: wasFavorite ? "Eliminado de Favoritos" : "Guardado en Favoritos",
      })
    );
  }
}

export function toggleFavoritesView(): void {
  showingFavoritesOnly.value = true;
  currentCategory.value = "all";
  searchQuery.value = "";
  currentPage.value = 1;
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("category-changed", { detail: "all" })
    );
    window.dispatchEvent(
      new CustomEvent("toggle-favorites-view", {
        detail: true,
      })
    );
  }
}

export function resetCatalogFilters(): void {
  searchQuery.value = "";
  currentCategory.value = "all";
  showingFavoritesOnly.value = false;
  currentPage.value = 1;

  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("category-changed", { detail: "all" })
    );
    window.dispatchEvent(
      new CustomEvent("toggle-favorites-view", { detail: false })
    );
  }
}

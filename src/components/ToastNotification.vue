<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";

interface ToastItem {
  id: number;
  message: string;
}

const toasts = ref<ToastItem[]>([]);
let nextToastId = 0;

const addToast = (message: string) => {
  const id = ++nextToastId;
  toasts.value.push({ id, message });

  setTimeout(() => {
    toasts.value = toasts.value.filter((toast) => toast.id !== id);
  }, 2300);
};

const handleShowToast = (event: Event) => {
  const customEvent = event as CustomEvent<string>;
  if (customEvent.detail) {
    addToast(customEvent.detail);
  }
};

onMounted(() => {
  window.addEventListener("show-toast", handleShowToast);
});

onUnmounted(() => {
  window.removeEventListener("show-toast", handleShowToast);
});
</script>

<template>
  <div
    aria-live="polite"
    aria-atomic="true"
    class="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none"
  >
    <TransitionGroup
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="translate-y-3 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="translate-y-2 opacity-0"
    >
      <div
        v-for="toast in toasts"
        :key="toast.id"
        role="status"
        class="pointer-events-auto bg-slate-900 text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow-lg flex items-center gap-2"
      >
        <i class="fa-solid fa-circle-check text-blue-400" aria-hidden="true"></i>
        <span>{{ toast.message }}</span>
      </div>
    </TransitionGroup>
  </div>
</template>

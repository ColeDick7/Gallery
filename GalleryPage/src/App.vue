<script setup>
import { ref, onMounted } from "vue";
import { store } from "./store.js";
import Card from "primevue/card";

const show = ref(false);

onMounted(() => {
  store.fetchBirds();
});
</script>

<template>
  <header><h1>Galleria of Avians</h1></header>

  <div class="card-grid">
    <Card v-for="bird in store.birds" :key="bird.common" class="bird-card">
      <template #header>
        <img class="bird-img" :alt="bird.common" :src="bird.img" />
      </template>

      <template #title>{{ bird.common }}</template>
      <template #subtitle>{{ bird.scientific }}</template>
    </Card>
  </div>
</template>

<style scoped>
header {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100px;
}
h1 {
  font-family:
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    Oxygen,
    Ubuntu,
    Cantarell,
    "Open Sans",
    "Helvetica Neue",
    sans-serif;
}
.card-grid {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.bird-card {
  width: 25em;
  height: 25em;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(103, 136, 247, 0.877);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  cursor: pointer;
  overflow: hidden;
}

.bird-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 12px 24px rgba(245, 244, 244, 0.712);
}

.bird-img {
  width: 100%;
  height: 300px;
  object-fit: cover;
}
</style>

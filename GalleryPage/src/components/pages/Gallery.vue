<script setup>
import { ref, onMounted } from "vue";
import { store } from "../../store.js";
import Card from "primevue/card";

const show = ref(false);

onMounted(() => {
  store.fetchBirds();
});
</script>

<template>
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
.card-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.bird-card {
  width: 16rem;
  overflow: hidden;
}

.bird-img {
  width: 100%;
  height: 150px;
  object-fit: cover;
}
</style>

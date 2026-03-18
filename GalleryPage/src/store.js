import { reactive } from "vue";

export const store = reactive({
  birds: [],
  fetchBirds: async function () {
    try {
      const response = await fetch("/birds.json");
      const BirdData = await response.json();

      console.log("Loaded data:", BirdData);

      this.birds = BirdData.birds;
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  },
});

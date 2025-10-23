<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const project = ref(null);
const loading = ref(true);
const error = ref("");

onMounted(async () => {
  try {
    const { data } = await useFetch(`/api/projects/${route.params.id}`);
    project.value = data.value;
  } catch (err) {
    error.value = err.message || "Error al cargar el proyecto";
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="p-6 space-y-4">
    <div v-if="loading" class="text-gray-500">Cargando...</div>
    <div v-else-if="error" class="text-red-600">{{ error }}</div>
    <div v-else-if="project">
      <h1 class="text-3xl font-bold">{{ project.name }}</h1>
      <p class="text-gray-500 mb-4">LCP Code: {{ project.lcp_code }}</p>

      <div
        v-for="type in project.types"
        :key="type.id"
        class="border rounded-xl p-4 mb-4"
      >
        <h2 class="text-xl font-semibold">
          {{ type.name }} ({{ type.lcp_code }})
        </h2>
        <p class="text-sm text-gray-600">
          💰 Cap: {{ type.cap_budget }} | 💸 Exp: {{ type.exp_budget }}
        </p>

        <div
          v-for="sub in type.subindexes"
          :key="sub.id"
          class="ml-4 mt-2 border-l-4 border-gray-300 pl-4"
        >
          <h3 class="font-medium text-lg">{{ sub.name }}</h3>

          <div v-for="graph in sub.graphs" :key="graph.id" class="ml-4 mt-2">
            <p class="font-semibold text-blue-600">
              {{ graph.grafo }} - {{ graph.name }}
            </p>

            <ul class="ml-4 text-sm text-gray-700">
              <li
                v-for="act in graph.activities"
                :key="act.id"
                class="border-b border-gray-200 py-1"
              >
                <strong>{{ act.activity }}</strong
                >: {{ act.description }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

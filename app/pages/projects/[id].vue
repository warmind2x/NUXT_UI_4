<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();

const {
  data: project,
  pending,
  error,
  status,
} = await useFetch(`/api/projects/${route.params.id}`, {
  lazy: false,
});

function groupExpensesByPO(expenses) {
  const map = new Map();

  for (const e of expenses || []) {
    const key = e.purchase_order || "Sin PO";
    const existing = map.get(key);

    if (existing) {
      existing.total += e.amount || 0;
      // mantenemos la primera descripción no vacía
      if (!existing.description?.trim() && e.description?.trim()) {
        existing.description = e.description;
      }
    } else {
      map.set(key, {
        purchase_order: key,
        description: e.description?.trim() || "",
        total: e.amount || 0,
        currency: e.currency || "",
      });
    }
  }

  return Array.from(map.values());
}
</script>

<template>
  <div class="p-6 space-y-4">
    <!-- Loading -->
    <div v-if="pending" class="text-gray-500">Cargando...</div>

    <!-- Error -->
    <div v-else-if="error">
      <p class="text-red-600 font-semibold">
        Error {{ status }}: {{ error.statusMessage || error.message }}
      </p>
    </div>

    <!-- Datos -->
    <div v-else-if="project">
      <h1 class="text-3xl font-bold">{{ project.name }}</h1>
      <p class="text-gray-500 mb-4">LCP Code: {{ project.lcp_code }}</p>

      <div
        v-for="type in project.types"
        :key="type.id"
        class="border rounded-xl p-4 mb-4"
      >
        <h2 class="text-xl font-semibold">{{ type.name }}</h2>
        <p class="text-sm text-gray-600">
          💰 Cap: {{ type.cap_budget }} | 💸 Exp: {{ type.exp_budget }}
        </p>

        <!-- SUBINDEX -->
        <div
          v-for="sub in type.subindexes"
          :key="sub.id"
          class="ml-4 mt-4 border-l-4 border-gray-300 pl-4 pb-4"
        >
          <h3 class="font-medium text-lg">{{ sub.name }}</h3>

          <!-- 🟢 GASTOS AGRUPADOS -->
          <div v-if="sub.expenses?.length" class="mt-4">
            <h4 class="font-semibold text-gray-700">
              Gastos agrupados por Purchase Order:
            </h4>
            <ul class="text-sm text-gray-700 divide-y divide-gray-200">
              <li
                v-for="exp in groupExpensesByPO(sub.expenses)"
                :key="exp.purchase_order"
                class="py-1 flex justify-between"
              >
                <div>
                  <strong
                    v-if="exp.purchase_order && exp.purchase_order !== 'Sin PO'"
                  >
                    🧾 {{ exp.purchase_order }}
                  </strong>
                  <span v-if="exp.description"> - {{ exp.description }}</span>
                </div>
                <span class="font-medium">
                  {{ exp.total.toLocaleString() }} {{ exp.currency }}
                </span>
              </li>
            </ul>

            <!-- TOTAL GENERAL -->
            <div
              class="mt-4 border-t border-gray-300 pt-2 font-semibold flex justify-between text-gray-600"
            >
              <span>🔹 Total general del subíndice:</span>
              <span>
                {{
                  groupExpensesByPO(sub.expenses)
                    .reduce((sum, e) => sum + (e.total || 0), 0)
                    .toLocaleString()
                }}
                {{ sub.expenses?.[0]?.currency || "" }}
              </span>
            </div>
          </div>

          <!-- 🔷 GRAFOS -->
          <div v-for="graph in sub.graphs" :key="graph.id" class="ml-4 mt-4">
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

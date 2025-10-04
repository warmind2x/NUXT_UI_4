<template>
  <UNavigationMenu
    arrow
    content-orientation="vertical"
    :items="items"
    class="w-full justify-center"
  />
</template>

<script lang="ts" setup>
import type { NavigationMenuItem } from "@nuxt/ui";

const items = ref<NavigationMenuItem[]>([
  {
    label: "Administrador",
    icon: "i-lucide-box",

    active: true,
    children: [
      {
        label: "Upload",
        icon: "i-lucide-upload",
        description: "Carga informacion SAP",
        to: "/admin/upload",
      },
    ],
  },
]);
</script>

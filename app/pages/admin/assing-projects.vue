<template>
  <div class="flex flex-col flex-1 w-full">
    <div class="flex px-4 py-3.5 border-b border-accented">
      <UInput v-model="globalFilter" class="max-w-sm" placeholder="Filter..." />
    </div>

    <UTable
      ref="table"
      v-model:global-filter="globalFilter"
      :data="projects"
      :columns="columns"
    />

    <UModal
      v-model:open="open"
      title="Asignar Usuario"
      description="Agregue al proyecto seleccionado un usuario"
      :close="{
        color: 'primary',
        variant: 'outline',
        class: 'rounded-full',
      }"
    >
      <template #body>
        <UFormField label="User ID" required class="px-2">
          <UInput placeholder="Ingresa el User ID" v-model="userid" />
          <UButton
            class="p-2"
            label="Buscar Usuario"
            color="neutral"
            variant="outline"
            disabled
          />
        </UFormField>
      </template>
      <template #footer>
        <div class="flex justify-end gap-2">
          <UButton label="Cancel" color="neutral" @click="open = false" />
          <UButton
            label="Asignar Usuario"
            color="primary"
            @click="assignUser"
          />
        </div>
      </template>
    </UModal>
  </div>
</template>

<script lang="ts" setup>
import { user } from "#build/ui";
import type { TableColumn } from "@nuxt/ui";
import type { Row } from "@tanstack/vue-table";
const UButton = resolveComponent("UButton");
const UDropdownMenu = resolveComponent("UDropdownMenu");

type Projects = {
  id: number;
  lcp_code: string;
  name: string;
  userId: string;
};

const open = ref(false);

const globalFilter = ref("");
const projectId = ref<number | null>(null);
const userid = ref<string | null>(null);

const columns: TableColumn<Projects>[] = [
  {
    accessorKey: "id",
    header: "ID",
    cell: ({ row }) => `#${row.getValue("id")}`,
  },
  { accessorKey: "lcp_code", header: "LCP CODE" },
  { accessorKey: "name", header: "NOMBRE" },
  { accessorKey: "userId", header: "USUARIO" },
  {
    id: "actions",
    cell: ({ row }) =>
      h(
        "div",
        { class: "text-right" },
        h(
          UDropdownMenu,
          {
            content: { align: "end" },
            items: getRowItems(row),
            "aria-label": "Actions dropdown",
          },
          () =>
            h(UButton, {
              icon: "i-lucide-ellipsis-vertical",
              color: "neutral",
              variant: "ghost",
              class: "ml-auto",
            })
        )
      ),
  },
];

function getRowItems(row: Row<Projects>) {
  return [
    { type: "label", label: "Actions" },
    {
      label: "Asignar usuario",
      onSelect() {
        open.value = true;
        projectId.value = row.original.id;
      },
    },
    { type: "separator" },
    {
      label: "Ver Detalle",
      onSelect() {
        navigateTo(`/projects/${row.original.id}`);
      },
    },
    { label: "View payment details" },
  ];
}

async function assignUser() {
  try {
    const id = projectId.value; // el id del proyecto seleccionado
    const userId = userid.value; // el id del usuario a asignar

    const { data, error } = await useFetch(`/api/projects/${id}`, {
      method: "PATCH",
      body: { userId },
    });

    if (error.value) throw error.value;

    console.log("Proyecto actualizado:", data.value);
    open.value = false;
    await refresh();
    userid.value = null;
  } catch (err) {
    console.error("Error al asignar usuario:", err);
  }
}

const { data: projects, refresh } = await useFetch("/api/projects/projects");
</script>

<style></style>

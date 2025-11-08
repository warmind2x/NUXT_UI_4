<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    <UCard class="w-auto">
      <template #header>
        <h1>Subir CN41N desde SAP</h1>
      </template>
      <div class="flex justify-center">
        <UFileUpload
          v-model="CN41N"
          class="w-96 min-h-48"
          accept=".xlsx"
          label="Arrastre y suelte el archivo aquí o haga clic para seleccionar"
          description=".xlsx (Exportado desde SAP)"
          @change="
            (files) => {
              console.log('Selected CN41N file:', files);
              isCN41NUp = false;
            }
          "
        />
      </div>

      <template #footer>
        <div class="flex justify-end gap-2">
          <div>
            <UButton
              color="primary"
              label="Subir"
              @click="uploadCN41N"
              :disabled="isCN41NUp"
            />
          </div>
          <div>
            <UButton color="neutral" label="Reset" @click="resetCN41N" />
          </div>
        </div>
      </template>
    </UCard>
    <UCard class="w-auto">
      <template #header>
        <h1>Subir PRESUPUESTO desde SAP</h1>
      </template>
      <div class="flex justify-center">
        <UFileUpload
          v-model="presupuesto"
          class="w-96 min-h-48"
          accept=".xlsx"
          label="Arrastre y suelte el archivo aquí o haga clic para seleccionar"
          description=".xlsx (Exportado desde SAP)"
          @change="
            (files) => {
              console.log('Selected presupuesto file:', files);
              ispresupuestoUp = false;
            }
          "
        />
      </div>

      <template #footer>
        <div class="flex justify-end gap-2">
          <div>
            <UButton
              color="primary"
              label="Subir"
              @click="uploadpresupuesto"
              :disabled="ispresupuestoUp"
            />
          </div>
          <div>
            <UButton color="neutral" label="Reset" @click="resetpresupuesto" />
          </div>
        </div>
      </template>
    </UCard>
    <UCard class="w-auto">
      <template #header>
        <h1>Subir REAL desde SAP</h1>
      </template>
      <div class="flex justify-center">
        <UFileUpload
          v-model="real"
          class="w-96 min-h-48"
          accept=".xlsx"
          label="Arrastre y suelte el archivo aquí o haga clic para seleccionar"
          description=".xlsx (Exportado desde SAP)"
          @change="
            (files) => {
              console.log('Selected presupuesto file:', files);
              isRealUp = false;
            }
          "
        />
      </div>

      <template #footer>
        <div class="flex justify-end gap-2">
          <div>
            <UButton
              color="primary"
              label="Subir"
              @click="uploadReal"
              :disabled="isRealUp"
            />
          </div>
          <div>
            <UButton color="neutral" label="Reset" @click="resetReal" />
          </div>
        </div>
      </template>
    </UCard>
    <UCard class="w-auto">
      <template #header>
        <h1>Subir COMPROMETIDO desde SAP</h1>
      </template>
      <div class="flex justify-center">
        <UFileUpload
          v-model="comprometido"
          class="w-96 min-h-48"
          accept=".xlsx"
          label="Arrastre y suelte el archivo aquí o haga clic para seleccionar"
          description=".xlsx (Exportado desde SAP)"
          @change="
            (files) => {
              console.log('Selected comprometido file:', files);
              isComprometidoUp = false;
            }
          "
        />
      </div>

      <template #footer>
        <div class="flex justify-end gap-2">
          <div>
            <UButton
              color="primary"
              label="Subir"
              @click="uploadComprometido"
              :disabled="isComprometidoUp"
            />
          </div>
          <div>
            <UButton color="neutral" label="Reset" @click="resetComprometido" />
          </div>
        </div>
      </template>
    </UCard>
  </div>
</template>

<script setup>
// Add your script logic here

const CN41N = ref(null);
const isCN41NUp = ref(false);

const presupuesto = ref(null);
const ispresupuestoUp = ref(false);

const real = ref(null);
const isRealUp = ref(false);

const comprometido = ref(null);
const isComprometidoUp = ref(false);

async function uploadCN41N() {
  // Logic to handle file upload
  const formData = new FormData();
  formData.append("file", CN41N.value);
  try {
    const response = await $fetch("/api/uploads/CN41N", {
      method: "POST",
      body: formData,
    });
    console.log("File uploaded successfully:", response);
    isCN41NUp.value = true;
    CN41N.value = null;
  } catch (error) {
    console.error("Error uploading file:", error);
  }
}

function resetCN41N() {
  CN41N.value = null;
  console.log("CN41N file input reset");
}

async function uploadpresupuesto() {
  // Logic to handle file upload
  const formData = new FormData();
  formData.append("file", presupuesto.value);
  try {
    const response = await $fetch("/api/uploads/presupuesto", {
      method: "POST",
      body: formData,
    });
    console.log("File uploaded successfully:", response);
    isCN41NUp.value = true;
    CN41N.value = null;
  } catch (error) {
    console.error("Error uploading file:", error);
  }
}

function resetpresupuesto() {
  presupuesto.value = null;
  console.log("presupuesto file input reset");
}

async function uploadReal() {
  // Logic to handle file upload
  const formData = new FormData();
  formData.append("file", real.value);
  try {
    const response = await $fetch("/api/uploads/real", {
      method: "POST",
      body: formData,
    });
    console.log("File uploaded successfully:", response);
    isRealUp.value = true;
    real.value = null;
  } catch (error) {
    console.error("Error uploading file:", error);
  }
}

function resetReal() {
  real.value = null;
  console.log("presupuesto file input reset");
}

async function uploadComprometido() {
  // Logic to handle file upload
  const formData = new FormData();
  formData.append("file", comprometido.value);
  try {
    const response = await $fetch("/api/uploads/comprometido", {
      method: "POST",
      body: formData,
    });
    console.log("File uploaded successfully:", response);
    isComprometidoUp.value = true;
    comprometido.value = null;
  } catch (error) {
    console.error("Error uploading file:", error);
  }
}

function resetComprometido() {
  comprometido.value = null;
  console.log("Comprometido file input reset");
}

onMounted(() => {
  isCN41NUp.value = true;
  ispresupuestoUp.value = true;
  isRealUp.value = true;
  isComprometidoUp.value = true;
});
</script>

<style scoped>
/* Add your styles here */
</style>

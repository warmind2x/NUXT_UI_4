<template>
  <div class="min-h-screen flex flex-col">
    <nav>
      <UINavbar />
    </nav>
    <main class="flex-grow p-4">
      <slot />
    </main>
    <footer class="bg-gray-800 text-center text-sm text-gray-100 py-4 border-t">
      <p>
        © {{ new Date().getFullYear() }} Warmind2x - Todos los derechos
        reservados
      </p>
    </footer>
  </div>
</template>

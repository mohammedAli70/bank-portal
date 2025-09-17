<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <!-- Header -->
    <!-- <header class="bg-blue-600 text-white p-4">
      <h1 class="text-lg font-bold">Bank Portal</h1>
    </header> -->

    <Navbar />

    <!-- Main content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-200 text-center p-3 text-sm">
      © {{ new Date().getFullYear() }} Bank Portal
    </footer>
  </div>
</template>

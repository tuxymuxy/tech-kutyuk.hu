<template>
  <nav class="fixed top-4 left-1/2 -translate-x-1/2 z-50">
    <div
      class="container mx-auto rounded-full border border-white/10 bg-white/5 px-6 py-3 text-white shadow-lg backdrop-blur-lg"
    >
      <div class="flex items-center justify-center space-x-6">
        <NuxtLink to="/" class="transition hover:text-gray-300">Kezdőlap</NuxtLink>
        <NuxtLink to="/about" class="transition hover:text-gray-300">Rólam</NuxtLink>
        <NuxtLink to="/files" class="transition hover:text-gray-300">Fájlok</NuxtLink>
        <NuxtLink to="/contact" class="transition hover:text-gray-300">Setupom</NuxtLink>
        <NuxtLink to="/idk" class="transition hover:text-gray-300">Videóim</NuxtLink>
      </div>
    </div>
  </nav>
</template>
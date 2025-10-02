<template>
  <div class="min-h-screen w-full bg-black relative">
    <div
      class="absolute inset-0 opacity-30"
      style="
        background-image: linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
        background-size: 60px 60px;
      "
    />
    <NavBar />
    <NuxtPage />
  </div>
</template>
<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}
*{
  font-family: Lato;
}
</style>
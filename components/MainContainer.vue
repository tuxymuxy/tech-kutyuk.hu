<template>
  <div class="relative z-10 flex min-h-screen items-center justify-center">
    <div class="w-[80%] md:w-[40%]  max-h-[80vh] overflow-y-auto rounded-xl border no-scrollbar border-white/10 bg-white/5 p-8 text-center text-white shadow-2xl backdrop-blur-lg">

      <slot />
    </div>
  </div>
</template>
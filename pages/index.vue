<template>
  <div class="relative z-10 flex min-h-screen items-center justify-center">
    <div class="max-w-2xl rounded-xl border border-white/10 bg-white/5 p-8 text-center text-white shadow-2xl backdrop-blur-lg">
    <VueWriter class="mb-4 text-2xl font-bold" :array="['Tech Kütyük']" />

    <p class="text-md text-white/80">
        Minden, ami Tech és Elektronika!
      </p>
    </div>
  </div>
</template>
<script>
import { VueWriter } from "vue-writer";
export default {
  components: { VueWriter },
};
</script>
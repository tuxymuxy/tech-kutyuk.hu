<template>
  <MainContainer>
    <VueWriter class="mb-4 text-2xl font-bold" :array="['Tech Kütyük']" />

    <p class="text-md text-white/80">
        Minden, ami Tech és Elektronika!
      </p>
    </MainContainer>
</template>
<script>
import { VueWriter } from "vue-writer";
export default {
  components: { VueWriter },
};
</script>
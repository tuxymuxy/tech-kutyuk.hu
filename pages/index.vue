<template>
  <MainContainer>
      <VueWriter class="mb-4 text-2xl font-bold" :array="['Tech Kütyük']" />
    <p class="text-md text-white/80">
        Minden, ami Tech és Elektronika!
      </p>
    </MainContainer>
</template>
<script lang="ts" setup>
defineOgImageComponent('NuxtSeo', {
  title: 'Minden ami Tech és Elektronika!',
  description: 'Üdv az oldalamon! Itt megtalálsz mindent, ami tech, vagy elektronika!',
  theme: '#0000a8',
  colorMode: 'dark',
})
</script>
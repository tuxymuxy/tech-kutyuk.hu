<template>
  <MainContainer>
      <VueWriter class="mb-4 text-lg md:text-2xl font-bold " :array="['Tech Kütyük']" />
      <p class="text-s md:text-md text-white/80">
        Minden, ami Tech és Elektronika!
      </p>
      <div class="hero text-s md:text-md">
        <p>
          Ezen az oldalon meg tudjátok nézni, hogy mi lesz a következő tartalom a csatornán, illetve ha fájlt szeretnék megosztani, azt is itt fogom megtenni.
        </p>
      </div>
      <div class="nextVideo bg-white/5 p-2 rounded-lg mt-10">
        <h2 class="text-md md:text-2xl font-bold text-center">Következő videó:</h2>
        <template v-if="pending">
          <p class="text-center text-white/80 mt-4">Betöltés...</p>
        </template>
        <template v-else-if="error">
          <p class="text-center text-red-400 mt-4">Nem sikerült betölteni az adatokat.</p>
        </template>
        <template v-else>
          <h3 class="md:text-l text-md text-white/80 text-center mt-2">Cím: <span>{{ data.title }}</span></h3>
          <img :src="data.image" class="w-[60%] rounded-lg mt-2 mx-auto" alt="Következő videó" />
            <p class="text-sm md:text-lg text-center text-white/80 mt-4">Várható megjelenés: <span>{{ data.outDate ? formatDate(data.outDate) : '----. --. --.' }}</span></p>
        </template>
      </div>
    </MainContainer>
</template>
<script lang="ts" setup>
defineOgImageComponent('NuxtSeo', {
  title: 'Minden ami Tech és Elektronika!',
  description: 'Üdv az oldalamon! Itt megtalálsz mindent, ami tech, vagy elektronika!',
  theme: '#0000a8',
  colorMode: 'dark',
})

const { data, pending, error } = await useAsyncData('nextVideo', () => $fetch('/api/next-video'));

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' });
}
</script>
<style>
.hero {
  margin-top: 20px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  color: #ffffff;
  line-height: 1.6;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
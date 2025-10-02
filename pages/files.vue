<template>
  <MainContainer>
    <div>
      <h2 class="text-xl font-bold mb-4">Feltöltött fájljaim</h2>
      <template v-if="pending">
        <p class="text-md text-white/80">Betöltés...</p>
      </template>
      <template v-else-if="error">
        <p class="text-md text-red-400">Nem sikerült betölteni a fájlokat.</p>
      </template>
      <template v-else>
        <ul v-if="files.length" class="space-y-2">
          <li v-for="file in files" :key="file">
            <a
              :href="`/api/download/${file}`"
              class="text-blue-400 hover:underline"
              target="_blank"
              rel="noopener"
            >
              {{ file }}
            </a>
          </li>
        </ul>
        <p v-else class="text-md text-white/80">Egyenlőre nincs itt semmi! Nézz vissza később!</p>
      </template>
    </div>
  </MainContainer>
</template>

<script lang="ts" setup>
const { data: files, pending, error } = await useAsyncData('files', () => $fetch('/api/files'));

</script>
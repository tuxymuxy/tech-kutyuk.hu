<template>
  <div class="select-none relative rounded-full border border-white/10 bg-white/5 p-1 mb-8 w-[100%] md:w-[50%] mx-auto">
    <div class="relative flex items-center">
      <div
        class="absolute h-full w-1/2 rounded-full bg-white/20 transition-transform duration-300 ease-in-out"
        :style="pillStyle"
      />

      <button
      class="relative z-10 flex-1 px-4 py-2 text-center rounded-full transition"
      :class="activeTab === 'videos' ? 'text-white' : 'text-white/50 hover:text-white'"
      @click="setActiveTab('videos')"
      >
        Videós
      </button>
      <button
      class="relative z-10 flex-1 px-4 py-2 text-center rounded-full transition"
      :class="activeTab === 'pc' ? 'text-white' : 'text-white/50 hover:text-white'"
      @click="setActiveTab('pc')"
      >
        PC
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  activeTab: {
    type: String,
    default: 'videos',
  },
});
const emit = defineEmits(['update:activeTab']);

const pillStyle = computed(() => ({
  transform: props.activeTab === 'pc' ? 'translateX(100%)' : 'translateX(0)',
}));

const setActiveTab = (tab) => {
  emit('update:activeTab', tab);
};
</script>
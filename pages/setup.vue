<template>
    <MainContainer>
      <SubNavBar :active-tab="activeTab" @update:active-tab="activeTab = $event" />

      <div v-if="activeTab === 'videos'">
        <ul>
            <li class="flex items-center gap-3">
                <Icon name="pepicons-pencil:photo-camera" size="32px"/>Canon EOS 700D
            </li>
            <li class="flex items-center gap-3">
                <Icon name="icons8:iphone" size="32px"/>iPhone 11 Pro Max (?)
            </li>
            <li class="flex items-center gap-3">
                <Icon name="ep:microphone" size="32px"/>Fifine AmpliGame A6V
            </li>
            <li class="flex items-center gap-3">
                <Icon name="hugeicons:software" size="32px"/>Final Cut Pro
            </li>
            <li class="flex items-center gap-3">
                <Icon name="iconoir:light-bulb" size="32px"/>Ring Light
            </li>
            <li class="flex items-center gap-3">
                <Icon name="icon-park-outline:chopping-board" size="32px"/>Late 2013 15" Macbook Pro
            </li>
        </ul>
      </div>
    <div v-if="activeTab === 'pc'">
        <ul>
            <li class="flex items-center gap-3">
                <Icon name="ix:pc-tower" size="32px"/>DELL Precision Tower 5810
            </li>
            <li class="flex items-center gap-3">
                <Icon name="hugeicons:gpu" size="32px"/>ASUS Phoenix GTX 1660 Super OC
            </li>
            <li class="flex items-center gap-3">
                <Icon name="lets-icons:cpu" size="32px"/>Intel Xeon E5-2698 v3 16mag
            </li>
            <li class="flex items-center gap-3">
                <Icon name="ri:ram-line" size="32px"/>2×8GB DDR4 2133MHz
            </li>
            <li class="flex items-center gap-3">
                <Icon name="ix:cogwheel" size="32px"/>Windows 11 Pro
            </li>
        </ul>
    </div>
    </MainContainer>
</template>

<script setup>
import { ref } from 'vue';

const activeTab = ref('videos');
</script>
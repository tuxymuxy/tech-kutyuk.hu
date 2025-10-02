<template>
    <MainContainer>
      <SubNavBar :active-tab="activeTab" @update:active-tab="activeTab = $event" />

      <div v-if="activeTab === 'videos'" class="text-left">
        <ul>
            <li class="flex items-center gap-3">
                <Icon name="pepicons-pencil:photo-camera" size="20px"/>Canon EOS 700D
            </li>
            <li class="flex items-center gap-3">
                <Icon name="icons8:iphone" size="20px"/>iPhone 11
            </li>
            <li class="flex items-center gap-3">
                <Icon name="ep:microphone" size="20px"/>Fifine AmpliGame A6V
            </li>
            <li class="flex items-center gap-3">
                <Icon name="ep:microphone" size="20px"/>No Name Csiptetős Mikrofon
            </li>
            <li class="flex items-center gap-3">
                <Icon name="hugeicons:software" size="20px"/>Final Cut Pro
            </li>
            <li class="flex items-center gap-3">
                <Icon name="iconoir:light-bulb" size="20px"/>Ring Light
            </li>
            <li class="flex items-center gap-3">
                <Icon name="radix-icons:align-bottom" size="20px"/>Hama Star 62
            </li>
            <li class="flex items-center gap-3">
                <Icon name="material-symbols:headphones-outline" size="20px"/>Marshall Major IV
            </li>
            <li class="flex items-center gap-3">
                <Icon name="icon-park-outline:chopping-board" size="20px"/>Late 2013 15" Macbook Pro
            </li>
        </ul>
      </div>
    <div v-if="activeTab === 'pc'" class="text-left">
        <ul>
            <li class="flex items-center gap-3">
                <Icon name="ix:pc-tower" size="20px"/>DELL Precision Tower 5810
            </li>
            <li class="flex items-center gap-3">
                <Icon name="hugeicons:gpu" size="20px"/>ASUS Phoenix GTX 1660 Super OC
            </li>
            <li class="flex items-center gap-3">
                <Icon name="lets-icons:cpu" size="20px"/>Intel Xeon E5-2698 v3 16mag
            </li>
            <li class="flex items-center gap-3">
                <Icon name="ri:ram-line" size="20px"/>2×8GB DDR4 2133MHz
            </li>
            <li class="flex items-center gap-3">
                <Icon name="solar:ssd-square-linear" size="20px"/>Micron 256GB NVMe SSD
            </li>
            <li class="flex items-center gap-3">
                <Icon name="solar:ssd-square-linear" size="20px"/>WD Green 240GB SSD
            </li>
            <li class="flex items-center gap-3">
                <Icon name="solar:ssd-square-linear" size="20px"/>Hitachi 300GB HDD
            </li>
            <li class="flex items-center gap-3">
                <Icon name="akar-icons:gear" size="20px"/>Windows 10 Professional
            </li>
        </ul>
    </div>
    </MainContainer>
</template>

<script setup>
import { ref } from 'vue';

const activeTab = ref('videos');
</script>
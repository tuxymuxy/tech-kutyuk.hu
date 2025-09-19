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
                <Icon name="ep:microphone" size="32px"/>No Name Csiptetős Mikrofon
            </li>
            <li class="flex items-center gap-3">
                <Icon name="hugeicons:software" size="32px"/>Final Cut Pro
            </li>
            <li class="flex items-center gap-3">
                <Icon name="iconoir:light-bulb" size="32px"/>Ring Light
            </li>
            <li class="flex items-center gap-3">
                <Icon name="radix-icons:align-bottom" size="32px"/>Hama Star 62
            </li>
            <li class="flex items-center gap-3">
                <Icon name="material-symbols:headphones-outline" size="32px"/>Marshall Major IV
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
                <Icon name="solar:ssd-square-linear" size="32px"/>Micron 256GB NVMe SSD
            </li>
            <li class="flex items-center gap-3">
                <Icon name="solar:ssd-square-linear" size="32px"/>WD Green 240GB SSD
            </li>
            <li class="flex items-center gap-3">
                <Icon name="solar:ssd-square-linear" size="32px"/>Hitachi 300GB HDD
            </li>
            <li class="flex items-center gap-3">
                <Icon name="akar-icons:gear" size="32px"/>Windows 10 Professional
            </li>
        </ul>
    </div>
    </MainContainer>
</template>

<script setup>
import { ref } from 'vue';

const activeTab = ref('videos');
</script>
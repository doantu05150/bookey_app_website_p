<script setup lang="ts">
const containerRef = ref(null)

useSwiper(containerRef, {
  loop: true,
  autoplay: { delay: 5000 },
})
</script>

<template>
  <ClientOnly>
    <swiper-container ref="containerRef" :init="false" class="block h-full">
      <swiper-slide v-for="i in 3" :key="i" class="h-full">
        <div class="h-full w-full">
          <img
            :src="`/images/home/slider${i}.png`"
            alt="slide"
            class="w-full h-full object-cover"
          />
        </div>
      </swiper-slide>
    </swiper-container>
  </ClientOnly>
</template>

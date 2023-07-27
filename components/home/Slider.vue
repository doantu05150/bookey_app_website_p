<template>
  <ClientOnly>
    <Swiper class="h-full">
      <SwiperSlide v-for="i in 3" :key="i" class="h-full">
        <div class="h-full w-full">
          <img
            :src="`/images/home/slider${i}.png`"
            alt="slide"
            class="w-full h-full object-cover"
          />
        </div>
      </SwiperSlide>
    </Swiper>
  </ClientOnly>
</template>

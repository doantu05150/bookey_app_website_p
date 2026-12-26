<script setup lang="ts">
const { t } = useI18n()
const services = [
  'beauty_salon',
  'barbershop',
  'hair_salon',
  'nail_salon',
  'massage_services',
  'dental_clinic',
]
</script>

<template>
  <section>
    <h2 class="bheading text-center">{{ t('industries.title') }}</h2>
    <p class="text-center mt-4 mb-8 md:mb-10 text-main-black-5">
      {{ t('industries.text') }}
    </p>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      <div
        v-for="service in services"
        :key="service"
        class="rounded-xl p-4 relative pb-[100%] bg-main-orange overflow-hidden aaa"
      >
        <img
          :src="`/images/services/${service}.png`"
          :alt="t(`industries.${service}`)"
          class="absolute inset-0 w-full h-full object-cover"
        />
        <div
          class="absolute bottom-0 left-0 w-full pb-6 px-3 text-center text-white z-[1] font-bold text-xl"
        >
          {{ t(`industries.${service}`) }}
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@reference '../../assets/css/main.css';

.aaa::before {
  content: '';
  background: linear-gradient(to top, #000, transparent);
  @apply absolute bottom-0 left-0 w-full h-[60%] z-[1];
}
</style>

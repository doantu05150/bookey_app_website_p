<script setup lang="ts">
const services = ref([
  // { name: 'Spa', key: 'spa', image: 'spa.png' },
  { name: 'Spa, Beauty Salon', key: 'beauty_salon', image: 'beauty_salon.png' },
  { name: 'Barbershop', key: 'barbershop', image: 'barbershop.png' },
  { name: 'Hair Salon', key: 'hair_salon', image: 'hair_salon.png' },
  { name: 'Nail Salon', key: 'nail_salon', image: 'nail_salon.png' },
  {
    name: 'Massage Services',
    key: 'massage_services',
    image: 'massage_services.png',
  },
  { name: 'Dental Clinic', key: 'dental_clinic', image: 'dental_clinic.png' },
])
</script>

<template>
  <section>
    <h1 class="bheading text-center">Serve your business</h1>
    <p class="text-center mt-4 mb-8 md:mb-10 text-main-black-5">
      We are a professional team specializing in providing services, website
      management and scheduling services for spa, beauty, dental, barbershop...
    </p>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      <div
        v-for="service in services"
        :key="service.key"
        class="rounded-xl p-4 relative pb-[100%] bg-main-orange overflow-hidden aaa"
      >
        <img
          :src="`/images/services/${service.image}`"
          alt="img"
          class="absolute inset-0 w-full h-full object-cover"
        />
        <div
          class="absolute bottom-0 left-0 w-full pb-6 px-3 text-center text-white z-[1] font-bold text-xl"
        >
          {{ service.name }}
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

<script setup lang="ts">
const testimonials = ref([
  {
    name: 'Ngoc Anh',
    role: 'Owner, Lyla Spa',
    quote:
      'Before HENLICH online we wrote every appointment in a notebook. Now the calendar fills itself and our no-shows dropped by half.',
    rating: 5,
    color: 'bg-main-pink',
  },
  {
    name: 'Minh Tuan',
    role: 'Owner, T&T Barbershop',
    quote:
      'The booking website was live the same afternoon. Customers pick their barber and time slot without messaging us on Facebook.',
    rating: 5,
    color: 'bg-main-blue-1',
  },
  {
    name: 'Thu Ha',
    role: 'Manager, Belle Nail Studio',
    quote:
      'The revenue report is my favourite part. I finally know which services actually make money and which ones just fill time.',
    rating: 5,
    color: 'bg-main-purple',
  },
  {
    name: 'Dr. Quang',
    role: 'Founder, Smile Dental Clinic',
    quote:
      'Patient history and reminders in one screen. My front desk team learned the whole system in one morning.',
    rating: 5,
    color: 'bg-main-teal',
  },
])

const containerRef = ref(null)

useSwiper(containerRef, {
  loop: true,
  spaceBetween: 16,
  autoplay: { delay: 4000 },
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1280: { slidesPerView: 3 },
  },
})
</script>

<template>
  <section>
    <h2 class="bheading text-center">Loved by local businesses</h2>
    <p
      class="text-center mt-4 mb-8 md:mb-10 text-main-black-5 max-w-2xl mx-auto"
    >
      Spas, salons, barbershops and clinics use HENLICH online every day to keep
      their calendar full and their customers coming back.
    </p>
    <ClientOnly>
      <swiper-container ref="containerRef" :init="false">
        <swiper-slide
          v-for="item in testimonials"
          :key="item.name"
          class="h-auto"
        >
          <div class="card-wrapper p-4 md:p-6 h-full flex flex-col">
            <div class="center-x">
              <Icon
                v-for="star in item.rating"
                :key="star"
                name="material-symbols:star-rounded"
                size="20"
                class="text-main-yellow"
              />
            </div>
            <p class="mt-4 flex-1">"{{ item.quote }}"</p>
            <div class="center-x mt-6">
              <div
                class="h-10 w-10 rounded-full center text-white font-semibold shrink-0"
                :class="item.color"
              >
                {{ item.name.charAt(0) }}
              </div>
              <div class="ml-3">
                <div class="font-semibold">{{ item.name }}</div>
                <div class="text-sm text-main-black-5">{{ item.role }}</div>
              </div>
            </div>
          </div>
        </swiper-slide>
      </swiper-container>
    </ClientOnly>
  </section>
</template>

<style scoped>
/* the wrapper lives in the swiper-container shadow DOM */
swiper-container::part(wrapper) {
  align-items: stretch;
}

swiper-slide {
  height: auto;
}
</style>

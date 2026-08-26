<script setup lang="ts">
const steps = ref([
  {
    title: 'Create your account',
    description:
      'Sign up in a minute and tell us what kind of business you run: spa, salon, barbershop or clinic.',
    icon: 'material-symbols:person-add-outline-rounded',
  },
  {
    title: 'Set up services & staff',
    description:
      'Add your service list, prices, working hours and team members. We prepare the booking website for you.',
    icon: 'material-symbols:list-alt-outline-rounded',
  },
  {
    title: 'Share your booking link',
    description:
      'Put the link on Facebook, Instagram, Google Maps or your shop door. Customers book by themselves.',
    icon: 'material-symbols:share-outline',
  },
  {
    title: 'Grow with the numbers',
    description:
      'Track revenue, repeat customers and busy hours, then adjust your offers to keep the calendar full.',
    icon: 'material-symbols:trending-up-rounded',
  },
])
</script>

<template>
  <section class="bg-card-1 py-10 md:py-14 xl:py-16">
    <div class="container">
      <h2 class="bheading text-center">Up and running in 4 steps</h2>
      <p
        class="text-center mt-4 mb-8 md:mb-12 text-main-black-5 max-w-2xl mx-auto"
      >
        No technical knowledge needed. Most of our clients take their first
        online booking on the same day they sign up.
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(step, i) in steps"
          :key="step.title"
          class="relative flex flex-col"
        >
          <span
            class="hidden lg:block absolute top-6 left-14 right-0 h-px bg-line-5"
            :class="i === steps.length - 1 ? 'lg:hidden' : ''"
          />
          <div class="relative z-[1] center-x">
            <div
              class="h-12 w-12 rounded-full bg-main-blue-1 text-white center shrink-0"
            >
              <Icon :name="step.icon" size="24" />
            </div>
            <span class="ml-3 text-4xl font-bold text-line-4">
              0{{ i + 1 }}
            </span>
          </div>
          <h3 class="mt-4 text-xl font-semibold">{{ step.title }}</h3>
          <p class="mt-2 text-main-black-5">{{ step.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const features = ref([
  {
    name: 'Online booking 24/7',
    description:
      'Your customers book a slot from any device, at any hour. No phone calls, no double booking, no missed requests.',
    icon: 'material-symbols:calendar-month-outline-rounded',
    color: 'text-main-blue-1',
  },
  {
    name: 'Smart reminders',
    description:
      'Automatic SMS and email reminders before every appointment help you cut down no-shows and keep the calendar full.',
    icon: 'material-symbols:notifications-active-outline-rounded',
    color: 'text-main-orange',
  },
  {
    name: 'Staff & shift management',
    description:
      'Assign services to the right technician, track working hours and see who is free at a glance.',
    icon: 'material-symbols:groups-outline-rounded',
    color: 'text-main-purple',
  },
  {
    name: 'Customer profiles',
    description:
      'Every visit, note and preference stored in one place, so your team can serve regulars like old friends.',
    icon: 'material-symbols:contacts-outline-rounded',
    color: 'text-main-pink',
  },
  {
    name: 'Revenue reports',
    description:
      'See revenue, top services and busiest hours in a clear dashboard, then decide what to push next.',
    icon: 'material-symbols:bar-chart-4-bars-rounded',
    color: 'text-main-green',
  },
  {
    name: 'Your own website',
    description:
      'A fast, SEO friendly booking website with your brand, your domain and your services. Ready in a day.',
    icon: 'material-symbols:language',
    color: 'text-main-teal',
  },
])
</script>

<template>
  <section>
    <h2 class="bheading text-center">Everything you need in one place</h2>
    <p
      class="text-center mt-4 mb-8 md:mb-10 text-main-black-5 max-w-2xl mx-auto"
    >
      HENLICH online brings booking, staff, customers and reports together, so
      you spend less time on paperwork and more time on your customers.
    </p>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
      <div
        v-for="feature in features"
        :key="feature.name"
        class="card-wrapper p-4 md:p-6 flex flex-col hover:shadow-main duration-150"
      >
        <div class="h-12 w-12 rounded-xl bg-white center shrink-0">
          <Icon :name="feature.icon" size="26" :class="feature.color" />
        </div>
        <h3 class="mt-4 text-xl font-semibold">{{ feature.name }}</h3>
        <p class="mt-2 text-main-black-5 flex-1">{{ feature.description }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()

const features = [
  {
    key: 'booking',
    icon: 'material-symbols:calendar-month-outline-rounded',
    color: 'text-main-blue-1',
  },
  { key: 'page', icon: 'material-symbols:language', color: 'text-main-pink' },
  {
    key: 'email',
    icon: 'material-symbols:notifications-active-outline-rounded',
    color: 'text-main-orange',
  },
  {
    key: 'calendar',
    icon: 'material-symbols:list-alt-outline-rounded',
    color: 'text-main-purple',
  },
  { key: 'rules', icon: 'material-symbols:tune', color: 'text-main-green' },
  {
    key: 'self',
    icon: 'material-symbols:event-repeat-outline-rounded',
    color: 'text-main-indigo',
  },
  {
    key: 'staff',
    icon: 'material-symbols:groups-outline-rounded',
    color: 'text-main-red',
  },
  {
    key: 'choose',
    icon: 'material-symbols:person-check-outline-rounded',
    color: 'text-main-blue-1',
  },
  {
    key: 'roles',
    icon: 'material-symbols:badge-outline-rounded',
    color: 'text-main-orange',
  },
]
// Not built yet. Move one up once it is in the product.
const soon = [
  { key: 'customers', icon: 'material-symbols:contacts-outline-rounded' },
  { key: 'reports', icon: 'material-symbols:bar-chart-4-bars-rounded' },
]
</script>

<template>
  <section id="features" class="scroll-mt-6">
    <h2 class="bheading text-center">{{ t('features.title') }}</h2>
    <p
      class="text-center mt-4 mb-8 md:mb-10 text-main-black-5 max-w-2xl mx-auto"
    >
      {{ t('features.text') }}
    </p>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
      <div
        v-for="feature in features"
        :key="feature.key"
        class="card-wrapper p-4 md:p-6 flex flex-col"
      >
        <div class="h-12 w-12 rounded-xl bg-white center shrink-0">
          <Icon :name="feature.icon" size="26" :class="feature.color" />
        </div>
        <h3 class="mt-4 text-xl font-semibold">
          {{ t(`features.${feature.key}.name`) }}
        </h3>
        <p class="mt-2 text-main-black-5 flex-1">
          {{ t(`features.${feature.key}.text`) }}
        </p>
      </div>
    </div>

    <h3 class="mt-10 mb-5 text-2xl font-bold">{{ t('soon.title') }}</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
      <div
        v-for="item in soon"
        :key="item.key"
        class="rounded-3xl border border-dashed border-basic-4 p-4 md:p-6"
      >
        <h4 class="center-x text-lg font-semibold">
          <Icon :name="item.icon" size="22" class="mr-2 text-main-black-5" />
          {{ t(`soon.${item.key}.name`) }}
        </h4>
        <p class="mt-2 text-main-black-5">{{ t(`soon.${item.key}.text`) }}</p>
      </div>
    </div>
  </section>
</template>

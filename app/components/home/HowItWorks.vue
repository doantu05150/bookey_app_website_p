<script setup lang="ts">
const { t } = useI18n()
const steps = [
  { key: 'account', icon: 'material-symbols:person-add-outline-rounded' },
  { key: 'setup', icon: 'material-symbols:list-alt-outline-rounded' },
  { key: 'share', icon: 'material-symbols:share-outline' },
  { key: 'manage', icon: 'material-symbols:calendar-month-outline-rounded' },
]
</script>

<template>
  <section class="bg-card-1 py-10 md:py-14 xl:py-16">
    <div class="container">
      <h2 class="bheading text-center">{{ t('steps.title') }}</h2>
      <p
        class="text-center mt-4 mb-8 md:mb-12 text-main-black-5 max-w-2xl mx-auto"
      >
        {{ t('steps.text') }}
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(step, i) in steps"
          :key="step.key"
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
          <h3 class="mt-4 text-xl font-semibold">
            {{ t(`steps.${step.key}.name`) }}
          </h3>
          <p class="mt-2 text-main-black-5">
            {{ t(`steps.${step.key}.text`) }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

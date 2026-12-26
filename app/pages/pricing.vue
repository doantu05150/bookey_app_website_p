<script setup lang="ts">
const { t } = useI18n()
const { adminUrl } = useRuntimeConfig().public

useSeoMeta({
  title: () => t('seo.pricing.title'),
  description: () => t('seo.pricing.description'),
  ogTitle: () => `${t('seo.pricing.title')} · HENLICH online`,
  ogDescription: () => t('seo.pricing.description'),
})

const included = ['page', 'calendar', 'staff', 'email', 'card']
</script>

<template>
  <div class="container min-h-[60vh] py-10 md:py-14">
    <div class="text-center max-w-2xl mx-auto">
      <h1 class="bheading">{{ t('pricing.title') }}</h1>
      <p class="text-main-black-5 mt-5 mb-10">{{ t('pricing.text') }}</p>
    </div>
    <div class="max-w-md mx-auto rounded-xl border border-main-black-3 p-6">
      <h2 class="font-medium text-2xl">{{ t('pricing.plan') }}</h2>
      <p class="bheading mt-3 mb-4">{{ t('pricing.price') }}</p>
      <ul class="flex flex-col divide-y divide-line-4 mb-6">
        <li v-for="key in included" :key="key" class="center-x py-4">
          <span class="h-6 w-6 rounded bg-main-green center shrink-0">
            <Icon
              name="material-symbols:check-small-rounded"
              size="24"
              class="text-white"
            />
          </span>
          <span class="ml-4">{{ t(`pricing.${key}`) }}</span>
        </li>
      </ul>
      <ElButton :href="`${adminUrl}/sign-up`">
        {{ t('button.try_free') }}
      </ElButton>
    </div>
  </div>
</template>

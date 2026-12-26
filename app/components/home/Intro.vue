<script setup lang="ts">
const { t } = useI18n()
const { adminUrl } = useRuntimeConfig().public
</script>

<template>
  <section>
    <div
      class="card-wrapper shadow-main grid grid-cols-1 lg:grid-cols-2 gap-8 px-6 pt-10 md:px-10 lg:pt-0 xl:px-16"
    >
      <div class="flex flex-col items-start justify-center lg:py-16">
        <h1 class="bheading">{{ t('hero.title') }}</h1>
        <p class="mt-5 mb-8 text-lg text-main-black-5 max-w-xl">
          {{ t('hero.text') }}
        </p>
        <ElButton :href="`${adminUrl}/sign-up`">
          {{ t('button.try_free') }}
        </ElButton>
        <p class="mt-4 text-sm text-main-black-5">{{ t('hero.note') }}</p>
      </div>
      <!-- The real booking page of a sample store, cut off at the bottom. -->
      <div class="flex justify-center lg:pt-12 h-[420px] lg:h-[520px]">
        <img
          src="/images/home/booking-page.png"
          :alt="t('seo.image_alt')"
          width="390"
          height="800"
          class="w-[300px] h-auto self-start rounded-t-[36px] border-8 border-b-0 border-main-black-3"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('seo.home.title'),
  description: () => t('seo.home.description'),
  ogTitle: () => `${t('seo.home.title')} · HENLICH online`,
  ogDescription: () => t('seo.home.description'),
})
</script>

<template>
  <div>
    <div class="flex flex-col space-y-6 md:space-y-8 xl:space-y-10 pb-6">
      <HomeIntro class="container" />
      <HomeServices class="container" />
      <HomeFeatures class="container" />
      <HomeHowItWorks />
      <HomeWhyChooseUs />
      <div class="container"><HomeTrial /></div>
    </div>
  </div>
</template>

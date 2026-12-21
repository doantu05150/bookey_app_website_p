<script setup lang="ts">
const SITE_NAME = 'HENLICH online'

const { t } = useI18n()
const siteUrl = useSiteUrl()

useHead({
  titleTemplate: (title) =>
    title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · ${t('seo.tagline')}`,
  link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
})

// Defaults for every page; pages override title/description (see pages/*.vue).
// og:url, og:locale, canonical and hreflang come from useLocaleHead() in the layout.
useSeoMeta({
  description: () => t('seo.description'),
  ogSiteName: SITE_NAME,
  ogType: 'website',
  ogTitle: () => `${SITE_NAME} · ${t('seo.tagline')}`,
  ogDescription: () => t('seo.description'),
  ogImage: () => ({
    url: `${siteUrl}/images/og-image.jpg`,
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: t('seo.image_alt'),
  }),
  twitterCard: 'summary_large_image',
  themeColor: '#ffffff',
})
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

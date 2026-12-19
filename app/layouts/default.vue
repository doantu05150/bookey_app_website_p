<script setup lang="ts">
// Adds <html lang dir>, hreflang alternates, canonical and og:locale tags
// for the current locale. https://i18n.nuxtjs.org/docs/guide/seo
const i18nHead = useLocaleHead()

useHead(() => ({
  htmlAttrs: {
    lang: i18nHead.value.htmlAttrs.lang,
    dir: i18nHead.value.htmlAttrs.dir,
  },
  link: [...(i18nHead.value.link || [])],
  meta: [...(i18nHead.value.meta || [])],
}))
</script>

<template>
  <div class="bg-white text-main-black-2 flex flex-col min-h-screen">
    <div class="py-4">
      <partials-header />
    </div>
    <div class="flex-1">
      <slot />
    </div>
    <partials-footer />
  </div>
</template>

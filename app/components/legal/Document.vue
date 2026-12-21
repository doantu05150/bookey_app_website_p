<script setup lang="ts">
const props = defineProps<{ kind: 'privacy' | 'terms' }>()

const { locale } = useI18n()
const { contactEmail } = useRuntimeConfig().public
const doc = computed(() =>
  legalDocument(props.kind, locale.value, contactEmail),
)

useSeoMeta({
  title: () => doc.value.title,
  description: () => doc.value.intro[0],
  ogTitle: () => `${doc.value.title} · HENLICH online`,
})
</script>

<template>
  <article class="container max-w-3xl py-6 md:py-10">
    <h1 class="btitle">{{ doc.title }}</h1>
    <p class="mt-2 text-sm text-main-black-3">{{ doc.updated }}</p>
    <p
      v-for="(text, i) in doc.intro"
      :key="`intro-${i}`"
      class="mt-4 leading-relaxed"
    >
      {{ text }}
    </p>
    <section
      v-for="section in doc.sections"
      :key="section.heading"
      class="mt-8"
    >
      <h2 class="text-lg font-semibold">{{ section.heading }}</h2>
      <ul
        v-if="section.items"
        class="mt-3 list-disc space-y-2 pl-5 leading-relaxed"
      >
        <li v-for="(item, i) in section.items" :key="i">{{ item }}</li>
      </ul>
      <p
        v-for="(text, i) in section.paragraphs"
        :key="`p-${i}`"
        class="mt-3 leading-relaxed"
      >
        {{ text }}
      </p>
    </section>
  </article>
</template>

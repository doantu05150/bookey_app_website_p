<script setup lang="ts">
const { t } = useI18n()
const year = new Date().getFullYear()
const localePath = useLocalePath()
const { contactEmail } = useRuntimeConfig().public

const columns = [
  {
    title: 'footer.product',
    links: [
      { name: 'footer.features', link: '/#features' },
      { name: 'nav.pricing', link: '/pricing' },
    ],
  },
  {
    title: 'footer.company',
    links: [
      { name: 'nav.about_us', link: '/#about' },
      { name: 'footer.privacy', link: '/privacy' },
      { name: 'footer.terms', link: '/terms' },
    ],
  },
]
</script>

<template>
  <footer class="bg-card-5 text-basic-3 mt-6">
    <div class="container py-10 md:py-14">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
        <div class="col-span-2">
          <nuxt-link :to="localePath('/')" class="inline-block">
            <img
              src="/logo/logo-full-dark.png"
              alt="HENLICH online"
              class="h-10 w-auto object-contain"
            />
          </nuxt-link>
          <p class="mt-4 max-w-sm">{{ t('footer.about') }}</p>
          <a
            :href="`mailto:${contactEmail}`"
            class="inline-flex items-center mt-6 hover:text-white"
          >
            <Icon
              name="material-symbols:mail-outline-rounded"
              size="18"
              class="text-main-teal"
            />
            <span class="ml-3">{{ contactEmail }}</span>
          </a>
        </div>

        <div
          v-for="column in columns"
          :key="column.title"
          class="flex flex-col"
        >
          <h3 class="text-white font-semibold">{{ t(column.title) }}</h3>
          <nuxt-link
            v-for="link in column.links"
            :key="link.name"
            :to="localePath(link.link)"
            class="mt-3 hover:text-white duration-150"
          >
            {{ t(link.name) }}
          </nuxt-link>
        </div>
      </div>

      <p class="mt-10 pt-6 border-t border-basic-9 text-sm">
        &copy; {{ year }} HENLICH online. {{ t('footer.rights') }}
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
const { adminUrl } = useRuntimeConfig().public
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()

const navs = [
  { key: 'product', link: '/#features' },
  { key: 'pricing', link: '/pricing' },
  { key: 'about_us', link: '/#about' },
]
const other = computed(() => (locale.value === 'vi' ? 'en' : 'vi'))
</script>

<template>
  <header class="container">
    <div
      class="min-h-[72px] flex flex-wrap items-center gap-x-6 gap-y-3 w-full p-4 bg-card-3 rounded-xl"
    >
      <nuxt-link :to="localePath('/')">
        <img
          src="/logo/logo-full.png"
          alt="HENLICH online"
          class="h-9 w-auto object-contain"
        />
      </nuxt-link>
      <nav
        class="order-last w-full flex justify-between gap-4 md:order-none md:w-auto md:ml-auto md:gap-6"
      >
        <nuxt-link
          v-for="nav in navs"
          :key="nav.key"
          :to="localePath(nav.link)"
          class="text-sm font-medium text-main-black-2 hover:text-main-black-5"
        >
          {{ t(`nav.${nav.key}`) }}
        </nuxt-link>
      </nav>
      <div
        class="ml-auto md:ml-0 h-8 px-3 bg-white rounded-full center text-sm font-medium divide-x divide-basic-4"
      >
        <nuxt-link
          :to="switchLocalePath(other)"
          :aria-label="t('nav.switch')"
          class="pr-2 uppercase"
        >
          {{ other }}
        </nuxt-link>
        <a :href="`${adminUrl}/sign-up`" class="center-x pl-2">
          <Icon name="uil:user" />
          <span class="ml-1">{{ t('button.sign_up') }}</span>
        </a>
      </div>
    </div>
  </header>
</template>

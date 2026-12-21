<script setup lang="ts">
const navs = ref([
  { name: 'Product', link: '/' },
  { name: 'Pricing', link: '/pricing' },
  { name: 'About us', link: '/#about' },
])
const { adminUrl } = useRuntimeConfig().public
const localePath = useLocalePath()
</script>

<template>
  <header class="container">
    <div class="h-[72px] flex items-center w-full px-4 bg-card-3 rounded-xl">
      <nuxt-link to="/">
        <img
          src="/logo/logo-full.png"
          alt="HENLICH online"
          class="h-9 w-auto object-contain"
        />
      </nuxt-link>
      <div class="inline-flex items-center justify-end flex-1 gap-6 2xl:gap-8">
        <router-link
          v-for="(nav, i) in navs"
          :key="i"
          :to="localePath(nav.link)"
          class="uppercase text-sm font-medium text-main-black-2 hover:text-main-black-3"
        >
          {{ nav.name }}
        </router-link>
        <div
          class="h-8 px-3 bg-white rounded-full flex items-center justify-center font-medium divide-x divide-main-black-5"
        >
          <button class="flex items-center uppercase mr-2">
            <img
              src="/icons/vi-flag.png"
              alt="vi"
              class="w-5 h-5 object-cover mr-1"
            />
            <span>VI</span>
          </button>
          <a
            :href="`${adminUrl}/sign-up`"
            class="flex items-center pl-2 uppercase"
          >
            <Icon name="uil:user" />
            <span class="ml-1">Sign up</span>
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

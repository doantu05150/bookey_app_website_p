<script setup lang="ts">
const navs = ref([
  { name: 'Product', link: '/' },
  { name: 'Pricing', link: '/' },
  { name: 'About us', link: '/' },
])
</script>

<template>
  <header class="container">
    <div class="h-[72px] bg-card-gray rounded-xl flex items-center w-full px-4">
      <img
        src="/logo/logo-full.png"
        alt="logo"
        class="h-9 w-auto object-cover"
      />
      <div class="inline-flex items-center justify-end flex-1 gap-6 2xl:gap-8">
        <router-link
          v-for="(nav, i) in navs"
          :key="i"
          :to="nav.link"
          class="uppercase text-sm font-medium text-txt-black-2 hover:text-txt-black-3"
        >
          {{ nav.name }}
        </router-link>
        <div
          class="h-8 px-3 bg-white rounded-full flex items-center justify-center font-medium divide-x divide-txt-black-5"
        >
          <button class="flex items-center mr-2">
            <img
              src="/icons/vi-flag.png"
              alt="vi"
              class="w-5 h-5 object-cover mr-1"
            />
            VI
          </button>
          <button class="flex items-center pl-2">
            <img
              src="/icons/vi-flag.png"
              alt="vi"
              class="w-5 h-5 object-cover mr-1"
            />
            VI
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

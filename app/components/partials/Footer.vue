<script setup lang="ts">
const year = new Date().getFullYear()
const localePath = useLocalePath()
const { contactEmail } = useRuntimeConfig().public

const columns = ref([
  {
    title: 'Product',
    links: [
      { name: 'Features', link: '/' },
      { name: 'Pricing', link: '/pricing' },
      { name: 'Booking website', link: '/' },
      { name: 'Management website', link: '/' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { name: 'Spa & Beauty Salon', link: '/' },
      { name: 'Barbershop', link: '/' },
      { name: 'Hair & Nail Salon', link: '/' },
      { name: 'Dental Clinic', link: '/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About us', link: '/#about' },
      { name: 'Contact', link: '/' },
      { name: 'Privacy policy', link: '/privacy' },
      { name: 'Terms of service', link: '/terms' },
    ],
  },
])

const socials = ref([
  { name: 'Facebook', icon: 'uil:facebook-f', link: '/' },
  { name: 'Instagram', icon: 'uil:instagram', link: '/' },
  { name: 'YouTube', icon: 'uil:youtube', link: '/' },
  { name: 'LinkedIn', icon: 'uil:linkedin', link: '/' },
])

const contacts = ref([
  {
    icon: 'material-symbols:mail-outline-rounded',
    text: contactEmail,
  },
  { icon: 'material-symbols:call-outline', text: '+84 90 000 0000' },
  {
    icon: 'material-symbols:location-on-outline-rounded',
    text: 'Ho Chi Minh City, Vietnam',
  },
])
</script>

<template>
  <footer class="bg-card-5 text-basic-3 mt-6">
    <div class="container">
      <div class="py-10 md:py-14">
        <div class="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          <div class="col-span-2">
            <nuxt-link to="/" class="inline-block">
              <img
                src="/logo/logo-full-dark.png"
                alt="HENLICH online"
                class="h-10 w-auto object-contain"
              />
            </nuxt-link>
            <p class="mt-4 max-w-sm">
              Booking and management software for spa, beauty salon, barbershop,
              nail studio and dental clinic.
            </p>
            <div class="flex flex-col space-y-3 mt-6">
              <div
                v-for="contact in contacts"
                :key="contact.text"
                class="center-x"
              >
                <Icon :name="contact.icon" size="18" class="text-main-teal" />
                <span class="ml-3">{{ contact.text }}</span>
              </div>
            </div>
          </div>

          <div
            v-for="column in columns"
            :key="column.title"
            class="flex flex-col"
          >
            <h3 class="text-white font-semibold">{{ column.title }}</h3>
            <nuxt-link
              v-for="link in column.links"
              :key="link.name"
              :to="localePath(link.link)"
              class="mt-3 hover:text-white duration-150"
            >
              {{ link.name }}
            </nuxt-link>
          </div>
        </div>

        <div
          class="mt-10 pt-6 border-t border-basic-9 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <p class="text-sm">
            &copy; {{ year }} HENLICH online. All rights reserved.
          </p>
          <div class="center-x space-x-3">
            <a
              v-for="social in socials"
              :key="social.name"
              :href="social.link"
              :aria-label="social.name"
              class="h-9 w-9 rounded-full bg-basic-9 center hover:bg-main-blue-1 duration-150"
            >
              <Icon :name="social.icon" size="18" class="text-white" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

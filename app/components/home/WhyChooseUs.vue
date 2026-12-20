<script setup lang="ts">
const reasons = ref([
  {
    name: 'Easy to use',
    description:
      'A simple UI with full functionality and easy-to-use product, service can save time and reduce frustration for users',
    icon: 'material-symbols:data-usage',
  },
  {
    name: 'Save your money',
    description:
      'Reducing operating expenses can help businesses improve their profitability by trimming unnecessary costs',
    icon: 'ic:twotone-event-note',
  },
  {
    name: 'SEO friendly',
    description:
      'SEO friendly websites can help businesses rank higher in search engines',
    icon: 'tabler:seo',
  },
])
</script>

<template>
  <section
    id="about"
    class="bg-linear-to-t from-main-teal/30 to-transparent scroll-mt-6"
  >
    <div class="container">
      <div class="py-6 md:py-8">
        <h1 class="bheading">Why choose us</h1>
        <div class="grid grid-cols-3 gap-4">
          <div
            v-for="(reason, i) in reasons"
            :key="i"
            class="p-4 rounded-lg my-6 flex flex-col"
          >
            <div class="center-x">
              <Icon :name="reason.icon" size="24" />
              <span class="ml-3 text-xl font-semibold">{{ reason.name }}</span>
            </div>
            <p class="mt-3 ml-3 border-l border-main-black-5 pl-6 flex-1">
              {{ reason.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

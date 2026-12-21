<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('seo.pricing.title'),
  description: () => t('seo.pricing.description'),
  ogTitle: () => `${t('seo.pricing.title')} · HENLICH online`,
  ogDescription: () => t('seo.pricing.description'),
})

const current = ref('monthly')

const combos = ref([
  {
    name: 'Free',
    description: 'Free for 6 months',
    type: 'basic',
    price: 0,
    price_range: 'month',
    color: 'text-main-black-3',
    features: [
      'Free hosting and domain name for 6 months',
      'Booking website',
      'Management website',
      'Max 5 users',
    ],
  },
  {
    name: 'Premium',
    description:
      'Advanced priority support, analytics dashboard, suiable for medium businesses',
    type: 'premium',
    price: 10,
    price_range: 'month',
    color: 'text-main-purple',
    features: [
      'Free hosting and domain name for 12 months',
      'Booking website',
      'Management website',
      'Max 50 users',
    ],
  },
  {
    name: 'Enterprise',
    description:
      'High priority support, customized website, suggestion, suiable for large businesses',
    type: 'enterprise',
    price: 110,
    price_range: 'year',
    color: 'text-main-orange',
    features: [
      'Free hosting and domain name for 24 months',
      'Booking website',
      'Management website',
      'SMS & Email',
      'Max 100 users',
    ],
  },
])
</script>

<template>
  <div class="container min-h-screen">
    <div class="min-h-[26vh] center text-center">
      <div>
        <div class="bheading">Pay once, use forever</div>
        <p class="text-main-black-4 pt-6 pb-8">
          Get started with HENLICH online - a tool to manage your business and
          make it more efficient and easier to manage
        </p>
      </div>
    </div>
    <div class="flex">
      <div
        class="relative center-x ring-3 ring-main-black-3 rounded-lg mx-auto overflow-hidden"
      >
        <button
          class="bbutton h-10 px-6 md:px-8 xl:px-10 flex-1"
          @click="current = 'monthly'"
        >
          Monthly
        </button>
        <button
          class="bbutton h-10 px-6 md:px-8 xl:px-10 flex-1"
          @click="current = 'annually'"
        >
          Annually -10%
        </button>
        <span
          class="bg-main-black-3 h-10 w-1/2 absolute top-0 left-0 center duration-150 text-white"
          :class="current === 'monthly' ? 'translate-x-0' : ' translate-x-full'"
        >
          {{ current === 'monthly' ? 'Monthly' : 'Annually -10%' }}
        </span>
      </div>
    </div>
    <div class="py-10">
      <div class="grid grid-cols-3 gap-4 md:gap-6 xl:gap-8">
        <div v-for="(cb, i) in combos" :key="cb.type" class="flex">
          <div
            class="p-4 lg:p-6 rounded-xl border border-main-black-3 w-full"
            :class="i === 1 ? '' : 'my-4'"
          >
            <h3
              class="font-medium text-2xl xl:text-4xl"
              :class="[i === 1 ? 'mt-4' : '', cb.color]"
            >
              {{ cb.name }}
            </h3>
            <p class="pt-2 pb-4 text-main-black-5 text-base min-h-[72px]">
              {{ cb.description }}
            </p>
            <div class="flex items-start">
              <div class="text-xl mr-3 mt-1">$</div>
              <span class="bheading xl:text-6xl">{{ cb.price }}</span>
              <span v-if="cb.price" class="capitalize self-end mb-1 ml-3">
                / {{ cb.price_range }}
              </span>
            </div>
            <div class="flex flex-col divide-y divide-line-4">
              <div
                v-for="(feature, j) in cb.features"
                :key="`${i}${j}`"
                class="center-x py-4 space-x-4"
              >
                <div class="h-6 w-6 rounded bg-main-green center">
                  <Icon
                    name="material-symbols:check-small-rounded"
                    size="24"
                    class="text-white"
                  />
                </div>
                <p>{{ feature }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const reasons = [
  { key: 'easy', icon: 'material-symbols:thumb-up-outline-rounded' },
  { key: 'privacy', icon: 'material-symbols:lock-outline' },
  { key: 'seo', icon: 'material-symbols:share-outline' },
]
</script>

<template>
  <section
    id="about"
    class="bg-linear-to-t from-main-teal/30 to-transparent scroll-mt-6"
  >
    <div class="container">
      <div class="py-6 md:py-8">
        <h2 class="bheading">{{ t('why.title') }}</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            v-for="reason in reasons"
            :key="reason.key"
            class="p-4 rounded-lg md:my-6 flex flex-col"
          >
            <div class="center-x">
              <Icon :name="reason.icon" size="24" />
              <span class="ml-3 text-xl font-semibold">{{
                t(`why.${reason.key}.name`)
              }}</span>
            </div>
            <p class="mt-3 ml-3 border-l border-main-black-5 pl-6 flex-1">
              {{ t(`why.${reason.key}.text`) }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

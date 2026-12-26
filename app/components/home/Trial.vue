<script setup lang="ts">
const { t } = useI18n()
const { adminUrl } = useRuntimeConfig().public
</script>

<template>
  <section class="card-wrapper p-4 md:p-6 xl:p-8">
    <h2 class="btitle mb-6">{{ t('trial.title') }}</h2>
    <ElButton :href="`${adminUrl}/sign-up`">
      {{ t('button.try_free') }}
    </ElButton>
  </section>
</template>

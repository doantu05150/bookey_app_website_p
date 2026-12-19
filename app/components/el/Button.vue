<script setup lang="ts">
const props = defineProps({
  color: {
    type: String,
    default: 'black',
    validator: (value: string) => ['black', 'blue'].includes(value),
  },
  size: {
    type: String,
    default: 'md',
    validator: (value: string) =>
      ['xs', 'sm', 'md', 'lg', 'xl'].includes(value),
  },
})

const buttonColor = computed(() => `bbutton-${props.color}`)
const buttonSize = computed(() => `bbutton-${props.size}`)
</script>

<template>
  <button class="bbutton rounded-md" :class="[buttonColor, buttonSize]">
    <slot />
  </button>
</template>

<style scoped>
@reference '../../assets/css/main.css';

.bbutton-black {
  @apply bg-main-black-2 text-white;
}

.bbutton-blue {
  @apply bg-main-blue-1 text-white;
}
/* button sizes */
.bbutton-md {
  @apply h-10 px-3 md:px-4;
}
</style>

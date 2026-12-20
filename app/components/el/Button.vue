<script setup lang="ts">
const props = defineProps({
  // Renders a link instead of a button.
  href: {
    type: String,
    default: undefined,
  },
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
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    class="bbutton rounded-md inline-flex items-center justify-center"
    :class="[buttonColor, buttonSize]"
  >
    <slot />
  </component>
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

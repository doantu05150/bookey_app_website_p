<template>
  <div class="bg-white text-main-black-2 flex flex-col min-h-screen">
    <div class="py-4">
      <partials-header />
    </div>
    <div class="flex-1">
      <slot />
    </div>
    <partials-footer />
  </div>
</template>

<script setup lang="ts">
const { adminUrl } = useRuntimeConfig().public
</script>

<template>
  <section class="grid grid-cols-12 gap-4 lg:gap-6">
    <div class="card-wrapper p-4 md:p-6 xl:p-8 col-span-12">
      <h2 class="btitle mb-6">
        Let's start your <span class="text-main-blue-1">business</span> right
        now
      </h2>
      <ElButton :href="`${adminUrl}/sign-up`"> Try it free </ElButton>
    </div>
    <!-- <div class="col-span-12 lg:col-span-5">
      <div
        class="relative overflow-hidden rounded-l-full lg:rounded-l-xl rounded-r-full bg-main-blue-1 w-full h-full p-4 md:p-6 xl:p-8"
      >
        <div class="flex items-center h-full space-x-4">
          <input
            placeholder="Type your email"
            class="h-10 w-full rounded-full outline-none px-4"
          />
          <el-button>Submit</el-button>
        </div>
      </div>
    </div> -->
  </section>
</template>

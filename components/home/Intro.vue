<template>
  <section class="flex flex-col-reverse lg:flex-row gap-4">
    <div
      class="relative shadow-main bg-card-gray rounded-3xl min-h-[380px] w-full lg:w-1/2 overflow-hidden"
    >
      <div class="p-4 md:p-6 xl:p-8 absolute inset-0 w-full h-full">
        <div class="flex flex-col justify-between h-full">
          <p class="text-3xl md:text-4xl xl:text-5xl">
            Make your business
            <span class="font-bold italic xl:text-6xl"> more efficient </span>
            and
            <span class="font-bold italic xl:text-6xl">easier to manage</span>
          </p>
          <div class="">
            <div class="grid grid-cols-2 gap-4 self-end">
              <div class="flex items-center space-x-4">
                <span
                  class="text-4xl xl:text-6xl text-txt-blue-1 font-semibold"
                >
                  33
                </span>
                <span class="text-lg xl:text-2xl font-medium">
                  Trusted <br />
                  Clients
                </span>
              </div>
              <div class="flex items-center space-x-4">
                <span
                  class="text-4xl xl:text-6xl text-txt-blue-1 font-semibold"
                >
                  300%
                </span>
                <span class="text-lg xl:text-2xl font-medium"> Revenue </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      class="relative shadow-main bg-card-gray rounded-3xl min-h-[380px] w-full lg:w-1/2 overflow-hidden"
    >
      <HomeSlider />
    </div>
  </section>
</template>

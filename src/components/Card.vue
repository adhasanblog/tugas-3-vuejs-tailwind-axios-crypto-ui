<script setup lang="ts">

type Data = {
  rank: number
  name: string
  price_usd: number
  symbol: string
}

const props = defineProps<Data>()
</script>

<template>
  <div class="w-full flex bg-[#FFF2CC] border-1 border-[#DCBF69] p-4 space-x-4">
    <div class="flex flex-col flex-1 items-center justify-center">
      <h3 class="font-medium text-sm">Rank</h3>
      <p class="font-bold text-[24px]">{{props.rank}}</p>
    </div>
    <div class="flex flex-col flex-1 items-start">
      <h3 class="font-medium text-sm">{{props.name}}</h3>
      <p class="font-bold text-[24px]">{{ props.symbol }}</p>
    </div>
    <div class="flex flex-col flex-1  items-start">
      <h3 class="font-medium text-sm">USD</h3>
      <p class="font-bold text-[24px]">{{props.price_usd}}</p>
    </div>
  </div>
</template>
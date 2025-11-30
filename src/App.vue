<script setup lang="ts">
import Card from "@/components/Card.vue";
import {useAxios} from "./utils/axios.ts";

const {data, loading, error, refetch} = useAxios(
    'https://api.coinlore.net/api/tickers/'
)
</script>

<template>
  <div class="w-full max-w-[640px] mx-auto">
    <div class="flex justify-center items-center sticky top-0 z-99 bg-white py-4">
      <button  @click="refetch" class="flex justify-center items-center px-10 py-4 bg-[#0057D8] rounded rounded-md text-white">Refresh
      </button>
    </div>
    <div v-if="loading">Loading .....</div>
    <div v-else-if="error">
      Error: {{ error }}
      <button @click="refetch">Retry</button>
    </div>
    <div class="w-full flex flex-col">
      <Card v-for="(crypto, index) in data.data" :name="crypto.name" :symbol="crypto.symbol" :rank="crypto.rank" :price_usd="crypto.price_usd" :key="index"/>
    </div>
  </div>

</template>

<style scoped></style>

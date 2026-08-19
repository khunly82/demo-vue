<script setup lang="ts">
import { ProductService, productSymbol } from '@/services/productService';
import { inject, ref } from 'vue';
import Card from './Card.vue';
import Filters from './Filters.vue';

const productService = inject<ProductService>(productSymbol)!
const products = ref(productService.get())

function onFilterChanged(f: {search: string, category: string|null}) {
    products.value = productService.get(f.search, f.category)
}

</script>
<template>
    <Filters @changed="onFilterChanged"/>
    <div class="grid">
        <Card v-bind="pr" v-for="pr in products" :key="pr.id" />
    </div>
</template>
<style scoped>
.grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 15px;
}


</style>
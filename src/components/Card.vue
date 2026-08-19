<script setup lang="ts">
import type { Product } from '@/models/product';
const product = defineProps<Product>()
</script>
<template>
    <div class="card">
        <div class="card-image">
            <img :src="product.image">
        </div>
        <div class="card-content">
            <h4>{{ product.name }}</h4>
            <p>{{ product.description }}</p>
        </div>
    </div>
</template>
<style scoped>
.card {
    box-shadow: 5px 5px 10px 0 #ccc;
    aspect-ratio: 2/3;
    .card-image {
        img {
            width: 100%;
        }
    }
    .card-content {
        padding: 5px;
    }
}
</style>
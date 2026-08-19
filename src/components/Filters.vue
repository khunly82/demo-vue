<script setup lang="ts">
import { productSymbol, type ProductService } from '@/services/productService';
import { inject, ref, watchEffect } from 'vue';

const productService = inject<ProductService>(productSymbol)!
const categories = productService.getCategories()

const filters = ref<{
    search: string,
    category: string|null
}>({
    search: '',
    category: null
})

const emit = defineEmits<{
    (e: 'changed', response: {search: string,category: string|null}) : void
}>()

watchEffect(() => {
    emit('changed', filters.value)
})

</script>
<template>

    <div class="form-container">
        <div>
            <input v-model="filters.search" />
        </div>
        <div>
            <select v-model="filters.category">
                <option :value="null"> - </option>
                <option v-for="c in categories" :key="c">{{ c }}</option>
            </select>
        </div>
    </div>

</template>
<style scoped>
.form-container {
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
    > * {
        flex: 1;
    }
}
</style>
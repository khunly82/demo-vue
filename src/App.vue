<script setup lang="ts">
import { inject } from 'vue';
import Loader from './components/Loader.vue';
import { loadingSymbol, type LoadingService } from './services/loading-service.ts';
import Contact from './components/Contact.vue';

const loader = inject<LoadingService>(loadingSymbol)!
</script>

<template>
<Loader v-if="loader.isLoading.value" />
<Contact />
</template>

<style scoped>
  
</style>

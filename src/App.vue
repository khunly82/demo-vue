<script setup lang="ts">
import { inject } from 'vue';
import type { MyService } from './services/my-service';
import Header from './components/Header.vue';

const myService = inject<MyService>('key')!
</script>

<template>
<Header />
<button @click="myService.increase()">+</button>
</template>

<style scoped>
  
</style>
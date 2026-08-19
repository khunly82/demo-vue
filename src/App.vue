<script setup lang="ts">
import Footer from './components/Footer.vue';
import Header from './components/Header.vue';
import Products from './components/Products.vue';
</script>

<template>
<Header />
<main>
    <Products />
</main>
<Footer />
</template>

<style scoped>
  main{
    padding: 20px;
  }
</style>

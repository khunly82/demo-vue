<script setup lang="ts">
import { tooltip } from './directives/tooltip';

const accepter = 'acccsdfsd'
</script>

<template>
    <button v-tooltip="accepter">V</button>
    <button v-tooltip="'annuler'">X</button>

    <p v-tooltip="'coucou'">Lorem ipsum dolor sit amet consectetur adipisicing elit. Id, aliquam ab necessitatibus expedita earum saepe repellat culpa enim harum temporibus libero. Illo necessitatibus itaque facere officia ipsum labore autem ea!</p>
    <input type="text">
    <input v-focus type="text">
    <input type="text">

</template>

<style scoped>
  
</style>

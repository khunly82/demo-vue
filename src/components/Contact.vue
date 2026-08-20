<script setup lang="ts">
import { useLoadingForm } from '@/composables/useApplicationState';

const { executeWithLoading } = useLoadingForm()

function submitHandler() {
    const result = executeWithLoading(
        () => fetch('https://pokeapi.co/api/v2/pokemon')
    )
}

</script>
<template>

<input type="text">
<button @click="submitHandler">Envoyer</button>

</template>
<style scoped></style>
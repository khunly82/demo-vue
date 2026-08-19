<script setup lang="ts">
import type { MyService } from '@/services/my-service';
import { inject, ref } from 'vue';

const myService = inject<MyService>('key')!
const list = ref(myService.get(null, null))

function search() {
    list.value = myService.get('', '')
}

</script>

<template>
<p>{{ myService.count }}</p>
</template>
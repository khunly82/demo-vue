<script setup lang="ts">
import type { MyService } from '@/services/my-service';
import { inject } from 'vue';

const myService = inject<MyService>('key')!
</script>

<template>
<p>{{ myService.count }}</p>
</template>
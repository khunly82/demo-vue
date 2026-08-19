<script setup lang="ts">
import { computed, ref } from 'vue'

// const { count } = defineProps<{
//     count: number
// }>()

// const emit = defineEmits<{
//     (e: 'countChange', response: number): void,
// }>()

const nb = defineModel<number>('count', { required: true })

defineExpose({
    reset,
})

const style = computed(() => {
  if(nb.value < 3) {
    return { color: 'red' }
  } else if (nb.value < 5) {  
    return { color: 'orange' }
  } else if (nb.value < 8) {  
    return { color: 'blue' }
  } else {
    return { color: 'green' }
  }
})

const disabledMinus = computed(() => nb.value <= 0)
const disabledPlus = computed(() => nb.value >= 10)

function increase(value: number) {
  nb.value += value
  //emit('countChange', nb.value)
}

function reset() {
    nb.value = 0
}

</script>

<template>
<div>
    <button :disabled="disabledMinus" @click="increase(-1)">-</button>
    <span :style>{{ nb }}</span>
    <button :disabled="disabledPlus" @click="increase(1)">+</button>
</div>
</template>

<style scoped>
div {
    display: flex;
    justify-content: space-between;
}
</style>
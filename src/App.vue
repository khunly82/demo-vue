<script setup lang="ts">
import { computed, nextTick, reactive, ref, toRef, useTemplateRef } from 'vue'

let name = 'Khun'
let link = '<a href="https://google.be">Google</a>'
const nameReactif = ref('Khun')
const disabled = ref(true)

const p = useTemplateRef('paragraphe') 

const person = ref({ id: 42, nom: 'Khun', age: 44 })

const products = ref([
  { quantity: 5, unitPrice: 1.2 },
  { quantity: 3, unitPrice: 6 },
])

const total = computed(() => { 
  console.log('calcul du total')
  return  products.value.reduce((prev, current) => {
    return prev + current.quantity * current.unitPrice
}, 0)})

const isAdmin = ref(false)

const movies = ref([
    { id: 1, title: 'E.T.'},
    { id: 2, title: 'The Matrix'},
    { id: 3, title: 'The Lord of the Rings'},
]);


setTimeout(() => {
  name = 'Caroline'
  nameReactif.value = 'Caroline'
  disabled.value = false
  console.log('avant la mofif de la ref', p.value?.innerText)
  person.value.age = 45
  nextTick().then(() => {
    console.log('apres la mise à jour du DOM', p.value?.innerText)
  })
  console.log('apres la modif de la ref', p.value?.innerText)
  products.value.push({ 
    quantity: 1, unitPrice: 1.3
  })
  movies.value = [
    { id: 1, title: 'E.T.'},
    { id: 3, title: 'The Lord of the Rings 2'},
    { id: 4, title: 'Jurassic Park' }
  ]
}, 2000)
</script>

<template>
  <p>Hello {{ name }} !!</p>
  <!-- prévention xss -->
  <p>lien : {{ link }}</p>
  <p v-html="link"></p>
  <p>{{ nameReactif }}</p>

  <button :disabled>Click me</button>

  <hr>
  <p :class="{
    red: total < 25,
    green: total >= 25,
    underline: total >= 25
  }">{{ total }}</p>
  <p ref="paragraphe">Je m'appelle {{ person.nom }}, j'ai {{ person.age  }} ans.</p>
  <p>{{ total }}</p>

  <p v-if="isAdmin">Reservé aux admins</p>
  <p v-show="isAdmin">Reservé aux admins</p>


  <ul>
    <li v-for="value in movies" :key="value.id">{{ value.title }}</li>
  </ul>
  <br><br><br><br><br><br><br><br><br><br>
</template>

<style scoped>
  .red {
    color: red;
  }
  .green {
    color: green;
  }
  .underline {
    text-decoration: underline;
  }

  @keyframes anim {
    0% { opacity: 0; }
    100% { opacity: 1; }
  }

  li {
    animation-name: anim;
    animation-duration: 3s;
    animation-fill-mode: both;
    animation-delay: 1s;    
  }
</style>

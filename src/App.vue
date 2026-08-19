<script setup lang="ts">
// EX 1.1

import { computed, ref, type Ref } from 'vue';

const nb = ref(5)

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
}

// EX 1.2

const articles = ref([
    { nom: "Écouteurs sans fil", description: "Écouteurs bluetooth avec réduction de bruit", prix: 129.99, quantite: 0 },
    { nom: "Tasse à café", description: "Tasse en céramique 350ml", prix: 12.50, quantite: 0 },
    { nom: "Clavier mécanique", description: "Clavier gaming rétroéclairé", prix: 89.99, quantite: 0 },
    { nom: "Cahier premium", description: "Cahier A4 avec couverture rigide", prix: 15.99, quantite: 0 },
    { nom: "Sac à dos", description: "Sac à dos imperméable pour ordinateur", prix: 45.00, quantite: 0 },
    { nom: "Lampe de bureau", description: "Lampe LED ajustable", prix: 34.99, quantite: 0 },
    { nom: "Souris ergonomique", description: "Souris sans fil ergonomique", prix: 59.99, quantite: 0 },
    { nom: "Plante artificielle", description: "Plante décorative en pot", prix: 24.50, quantite: 0 },
    { nom: "Chargeur portable", description: "Batterie externe 10000mAh", prix: 29.99, quantite: 0 },
    { nom: "Support téléphone", description: "Support de bureau ajustable", prix: 19.99, quantite: 0 },
    { nom: "Enceinte portable", description: "Mini enceinte bluetooth étanche", prix: 49.99, quantite: 0 },
    { nom: "Agenda 2025", description: "Agenda journalier format A5", prix: 22.50, quantite: 0 },
    { nom: "Tapis de souris", description: "Tapis de souris XXL avec repose-poignet", prix: 27.99, quantite: 0 },
    { nom: "Câble USB", description: "Câble de charge tressé 2m", prix: 9.99, quantite: 0 },
    { nom: "Bloc-notes adhésif", description: "Pack de notes repositionnables", prix: 5.99, quantite: 0 },
    { nom: "Webcam HD", description: "Webcam 1080p avec micro intégré", prix: 79.99, quantite: 0 },
    { nom: "Pochette ordinateur", description: "Housse de protection 15 pouces", prix: 32.50, quantite: 0 },
    { nom: "Hub USB", description: "Hub 4 ports USB 3.0", prix: 25.99, quantite: 0 },
    { nom: "Ventilateur USB", description: "Mini ventilateur de bureau silencieux", prix: 18.50, quantite: 0 },
    { nom: "Support tablette", description: "Support ajustable pour tablette", prix: 28.99, quantite: 0 }
]);

function increaseQuantity(item: any, value: number) {
  item.quantite += value
}

const totalQuantity = computed(() => articles.value.reduce((n, c) => n + c.quantite, 0))

const ratio = () => totalQuantity.value >= 10 ? 0.95 : 1

const total = computed(() => 
  ratio() * articles.value.reduce((n, c) => n + c.prix * c.quantite, 0)
)

// EX 1.3

const time = ref(0)
const savedTimes = ref<number[]>([])

const intervalId = ref<number|null>(null)

let last = 0

function formatTime(duration: number) {
  const ms = (duration % 1000).toString().padStart(3, '0')
  const s = (Math.floor(duration / 1000) % 60).toString().padStart(2, '0')
  const m = Math.floor(duration / 60000).toString().padStart(2, '0')
  return `${m}:${s}:${ms}`
}

function startHandler() {
  if (intervalId.value) 
    return
  const startTime = Date.now()
  intervalId.value = window.setInterval(() => {
    time.value = Date.now() - startTime + last
  })
}

function stopHandler() {
  if(!intervalId.value)
    return
  window.clearInterval(intervalId.value)
  intervalId.value = null
  last = time.value
}
function saveHandler() {
  savedTimes.value.push(time.value)
}

function deleteTime(idx: number) {
  savedTimes.value.splice(idx, 1)
} 

</script>

<template>
  <p :style>{{ nb }}</p>
  <button :disabled="disabledMinus" @click="increase(-1)">-</button>
  <button :disabled="disabledPlus" @click="increase(1)">+</button>
  <hr>
  <table>
    <thead>
      <tr>
        <th>Nom</th>
        <th>Description</th>
        <th>Prix</th>
        <th>Quantite</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="p in articles" :key="p.nom">
        <td>{{ p.nom }}</td>
        <td>{{ p.description }}</td>
        <td>{{ p.prix }}</td>
        <td>{{ p.quantite }}</td>
        <td>
          <button :disabled="p.quantite < 1" @click="increaseQuantity(p, -1)">-</button>
          <button @click="increaseQuantity(p, 1)">+</button>
        </td>
      </tr>
    </tbody>
  </table>
  <template v-if="totalQuantity">
    <p>Quantity: {{ totalQuantity }}</p>
    <p>Total: {{ total.toFixed(2) }}</p>
  </template>

  <hr>

  <p>{{ formatTime(time) }}</p>
  <div>
    <button :disabled="intervalId != null" @click="startHandler">start</button>
    <button :disabled="!intervalId" @click="stopHandler">stop</button>
    <button @click="saveHandler">save</button>
  </div>
  <div>
    <table>
      <thead>
        <tr>
          <th>Time</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(t, i) in savedTimes" :key="i">
          <td>{{ formatTime(t) }}</td>
          <td><button @click="deleteTime(i)">Supprimer</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>


<style scoped>
  
</style>

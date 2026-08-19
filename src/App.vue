<script setup lang="ts">

import { computed, onMounted, ref, useTemplateRef } from 'vue';
import Counter from './components/Counter.vue';
import TableRow from './components/TableRow.vue';

const articles = ref([
    { nom: "Écouteurs sans fil", description: "Écouteurs bluetooth avec réduction de bruit", prix: 129.99, quantite: 0 },
    { nom: "Tasse à café", description: "Tasse en céramique 350ml", prix: 12.50, quantite: 0 },
    { nom: "Clavier mécanique", description: "Clavier gaming rétroéclairé", prix: 89.99, quantite: 0 },
    { nom: "Cahier premium", description: "Cahier A4 avec couverture rigide", prix: 15.99, quantite: 0 },
    { nom: "Sac à dos", description: "Sac à dos imperméable pour ordinateur", prix: 45.00, quantite: 0 },
    { nom: "Lampe de bureau", description: "Lampe LED ajustable", prix: 34.99, quantite: 0 },
    { nom: "Souris ergonomique", description: "Souris sans fil ergonomique", prix: 59.99, quantite: 0 },
    { nom: "Plante artificielle", description: "Plante décorative en pot", prix: 24.50, quantite: 6 },
    { nom: "Chargeur portable", description: "Batterie externe 10000mAh", prix: 29.99, quantite: 0 },
    { nom: "Support téléphone", description: "Support de bureau ajustable", prix: 19.99, quantite: 3 },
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


onMounted(() => {})

const counters = useTemplateRef('counter')

function reset() {
  counters.value?.forEach(c => c?.reset())
}

const totalQuantity = computed(() => articles.value.reduce((n, c) => n + c.quantite, 0))

const ratio = () => totalQuantity.value >= 10 ? 0.95 : 1

const total = computed(() => 
  ratio() * articles.value.reduce((n, c) => n + c.prix * c.quantite, 0)
)



</script>

<template>
  
  <button @click="reset">Reset</button>

  <table>
    <thead>
      <tr>
        <th>Nom</th>
        <th>Description</th>
        <th>Prix</th>
        <th>Quantite</th>
      </tr>
    </thead>
    <tbody>
      <TableRow v-for="p in articles" :key="p.nom">
        <td>{{ p.nom }}</td>
        <td>{{ p.description }}</td>
        <td>{{ p.prix }}</td>
        <!-- <td><Counter :count="p.quantite" @count-change="nb => p.quantite = nb"/></td> -->
        <td><Counter ref="counter" v-model:count="p.quantite"/></td>
      </TableRow>
    </tbody>
  </table>
  <template v-if="totalQuantity">
    <p>Quantity: {{ totalQuantity }}</p>
    <p>Total: {{ total.toFixed(2) }}</p>
  </template>

  
</template>


<style scoped>
  
</style>

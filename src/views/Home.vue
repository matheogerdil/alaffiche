<script setup>
import { ref } from 'vue'
import AfficheCard from '@/components/AfficheCard.vue'
import CinemaHeader from '@/components/CinemaHeader.vue'
import FilmList from '@/components/FilmList.vue'

// Liste réactive d'éléments à afficher
const affiches = ref([
  { id: 1, titre: 'Festival d’été', categorie: 'Concert', date: '15 Juillet' },
  { id: 2, titre: 'Exposition Photo', categorie: 'Art', date: '22 Août' },
  { id: 3, titre: 'Soirée Cinéma', categorie: 'Cinéma', date: '05 Septembre' }
])

const selectionActuelle = ref('')

// Fonction déclenchée par l'événement du composant enfant
function gererSelection(titreChoisi) {
  selectionActuelle.value = titreChoisi
}
</script>

<template>
    <CinemaHeader name="test"/>
  <main class="container page home">
    <h1>À l'affiche</h1>
    
    <p v-if="selectionActuelle" class="info">
      Vous avez sélectionné : <strong>{{ selectionActuelle }}</strong>
    </p>

    <FilmList/>
  </main>
</template>

<style scoped>
.home h1 {
  margin-bottom: 1.5rem;
}
.info {
  margin-bottom: 1.5rem;
  padding: 0.75rem 1rem;
  background: var(--color-surface);
  border-left: 4px solid var(--color-accent);
  border-radius: var(--radius-sm);
}
.info strong {
  color: var(--color-accent);
}
</style>

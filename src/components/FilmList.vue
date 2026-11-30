<style scoped>
@import '@/assets/cinema.css';
</style>

<template>
  <div class="filter">
    <input type="text" v-model="recherche" placeholder="Rechercher un film" />
  </div>

  <div class="film-list">
    <AfficheCard
      v-for="item in filmsDetail"
      :key="item.id"
      :id="item.id"
      :titre="item.titre"
      :categorie="item.categorie"
      :date="item.duree"
      :imageUrl="item.imageURL"
      @selectionner="gererSelection"
      
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AfficheCard from './AfficheCard.vue'
import { films } from '@/assets/arena-lapraille.js'

const emit = defineEmits(['selectionner'])
const recherche = ref('')

const gererSelection = (id) => {
  emit('selectionner', id)
}

const filmsDetail = computed(() => {
  const motCle = recherche.value.toLowerCase().trim()
  if (!motCle) return films

  return films.filter((film) =>
  film.titre?.toLowerCase().includes(motCle) || film.titreOriginal?.toLowerCase().includes(motCle)
  )
})
</script>

<script setup>
import { ref } from 'vue'
import AfficheCard from '@/components/AfficheCard.vue'
import CinemaHeader from '@/components/CinemaHeader.vue'
import FilmList from '@/components/FilmList.vue'
import { films } from '@/assets/arena-lapraille.js'
import { RouterLink,useRouter } from 'vue-router'

const selectionActuelle = ref(null)
const CinemaName = ref('praille')
const Name = ref('test')
const router = useRouter()
function gererSelection(idChoisi) {
  router.push('/film/'+idChoisi)
}
</script>

<template>
    <CinemaHeader :name="Name" :CinemaName="CinemaName"/>
  <main class="container page home">
    <h1>À l'affiche</h1>
    
    <p v-if="selectionActuelle" class="info">
      Vous avez sélectionné : <strong>{{ selectionActuelle.titre }}</strong>
    </p>

    <FilmList @selectionner="gererSelection"/>
  </main>
</template>

<style scoped>
@import '@/assets/cinema.css';

</style>

<script setup>
import { storeToRefs } from 'pinia'
import CinemaHeader from '@/components/CinemaHeader.vue'
import { usePanierStore } from '@/stores/panier'
import { useRouter } from 'vue-router'
const panier = usePanierStore()
const router = useRouter()
const { seances, nombreBillets, montantTotal } = storeToRefs(panier)
const { cancel } = panier
function gotopage(idFilm) {
  if (!idFilm) return
  router.push(`/film/${idFilm}`)
  // ou router.push({ name: 'film', params: { id: idFilm } })
}
</script>

<template>
  <CinemaHeader name="test" />

  <section v-if="seances.length > 0">
    <p>Billets : {{ nombreBillets }} — Total : {{ montantTotal }} €</p>

    <ul class="selection">
      <li
        v-for="seance in seances"
        :key="`${seance.idfilm}-${seance.salle}-${seance.heure}`"
        @click="gotopage(seance.idfilm ?? seance.idFilm)"
      >
        <span  class="selection__item">
          Film #{{ seance.idfilm }} — Salle {{ seance.salle }} à {{ seance.heure }}
          — <strong>{{ seance.quantite }} billet(s)</strong>
        </span>
        <button type="button" @click="cancel(seance)">
          Retirer la séance
        </button>
      </li>
    </ul>
  </section>

  <p v-else>Votre panier est vide.</p>
</template>

<style scoped>
@import '@/assets/cinema.css';
</style>
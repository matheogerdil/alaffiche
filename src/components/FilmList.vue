<template>

    <div class="film-list">
      <AfficheCard
        v-for="item in films"
        :key="item.id"
        :titre="item.titre"
        :categorie="item.categorie"
        :date="item.duree"
        @selectionner="gererSelection"
        :imageUrl = "item.imageURL"
      />
    </div>


</template>
<script setup>
import AfficheCard from './AfficheCard.vue';
import { films } from '@/assets/arena-lapraille.js'
console.log(films)
</script>

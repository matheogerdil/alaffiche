<style scoped></style>

<template>
<CinemaHeader name="test" CinemaName="la praille"/>
<br><br>
    <article class="film-detail">
        <img :src="filmsCurrent.imageURL" alt="" class="film-detail__poster">
        <div class="film-detail__content">
            <h1>{{ filmsCurrent.titre }}</h1>
            <div class="tags" v-for="value in filmsCurrent.genre">
                <span class="tag" >{{ value }}</span>
            </div>

            <p>{{ filmsCurrent.langue }}</p>
            <p>{{ filmsCurrent.duree }}</p>
            <p class="tag--age">{{ filmsCurrent.ageLegal }}</p>
        <SeanceCard :idfilm="listingId" v-for="value in filmsCurrent.seances" :salle="value.salle" :heure="value.heure"/>
        </div>
        <p class="film-detail__description">{{ filmsCurrent.description }}</p>
    </article>
</template>

<script setup>
import { computed } from 'vue'
import { films } from '@/assets/arena-lapraille.js'
import CinemaHeader from './CinemaHeader.vue';
import SeanceCard from './SeanceCard.vue';
const props = defineProps({
    listingId: {
        type: Number,
        required: true
    }
})
const filmsCurrent = computed(() => {
    return films.find(c => c.id === props.listingId)
})


</script>
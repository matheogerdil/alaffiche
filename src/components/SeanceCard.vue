<style scoped></style>

<template>
    <div class="seance">
        <p class="seance__salle">Salle: {{ salle }}</p>
        <p class="seance__heure">Heure: {{ heure }}</p>
    </div>
</template>

<script setup>

import CinemaHeader from './CinemaHeader.vue';

defineProps({
    salle: {
        type: Number,
        required:true
    },
    heure: {
        type: String,
        required:true

    }

})
</script>
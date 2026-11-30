<script setup>
import { computed } from 'vue'
import { cinemas } from '@/assets/cinema.js'
import CinemaHeader from '@/components/CinemaHeader.vue';
const props = defineProps({
    listingId: {
        type: Number,
        required: true
    }
})
const cinemaCurrent = computed(() => {
    return cinemas.find(c => c.id === props.listingId)
})
</script>

<template>
    <CinemaHeader :name="cinemaCurrent.name" />
  <div v-if="cinemaCurrent" class="cinema">
    <h2>{{ cinemaCurrent.name }}</h2>
    <p>{{ cinemaCurrent.adresse }}</p>
    <p>
      <a :href="cinemaCurrent.site" target="_blank">
        {{ cinemaCurrent.site }}
      </a>
    </p>
    <p><a :href="'tel:' +cinemaCurrent.phone ">{{ cinemaCurrent.phone }}</a></p>
  </div>
</template>

<style scoped>
</style>

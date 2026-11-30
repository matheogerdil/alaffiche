<script setup>
defineProps({
  titre: {
    type: String,
    required: true
  },
  categorie: {
    type: String,
    default: 'Événement'
  },
  date: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['selectionner'])
</script>

<template>
  <article class="film-card" @click="emit('selectionner', titre)">
    <img
      v-if="imageUrl"
      :src="imageUrl"
      :alt="`Affiche de ${titre}`"
      class="film-card__poster"
    >

    <div class="film-card__body">
      <div class="tags">
        <span class="tag">{{ categorie }}</span>
      </div>

      <h3 class="film-card__title">{{ titre }}</h3>
      <p class="film-card__meta">Durée : {{ date }}</p>
      <button
        type="button"
        class="btn btn-primary"
        @click.stop="emit('selectionner', titre)"
      >
        Voir les détails
      </button>
    </div>
  </article>
</template>

<style scoped>
/* Les boutons restent alignés en bas de carte, quelle que soit la longueur du titre */
.film-card__body {
  flex: 1;
}

.film-card__body .btn {
  margin-top: auto;
}
</style>
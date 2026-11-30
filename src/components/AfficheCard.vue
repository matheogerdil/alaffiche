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
        type: Number,
        required: true
    },
    imageUrl: {
        type: String,
        default: ''
    },
    id: {
        type: Number,
        required: true
    }
})

const emit = defineEmits(['selectionner'])
</script>

<template>
    <article class="film-card" @click="emit('selectionner', id)">
        <img v-if="imageUrl" :src="imageUrl" :alt="`Affiche de ${titre}`" class="film-card__poster">

        <div class="film-card__body">
            <div class="tags">
                <span class="tag">{{ categorie }}</span>
            </div>

            <h3 class="film-card__title">{{ titre }}</h3>
            <p class="film-card__meta">Durée : {{ date }} min</p>
            <button type="button" class="btn btn-primary" @click.stop="emit('selectionner', id)">
                Voir les détails
            </button>
        </div>
    </article>
</template>

<style scoped>
.film-card__body {
    flex: 1;
}

.film-card__body .btn {
    margin-top: auto;
}
</style>
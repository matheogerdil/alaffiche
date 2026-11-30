<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { usePanierStore, getCleSeance } from '@/stores/panier'

const props = defineProps({
  idfilm: {
    type: Number,
    required: true,
  },
  salle: {
    type: String,
    required: true,
  },
  heure: {
    type: String,
    required: true,
  },
})

const store = usePanierStore()
const { seances } = storeToRefs(store)

const cleCourante = computed(() =>
  getCleSeance({
    idfilm: props.idfilm,
    salle: props.salle,
    heure: props.heure,
  })
)

const countTicket = computed({
  get() {
    const trouvée = seances.value.find((item) => getCleSeance(item) === cleCourante.value)
    return trouvée ? Number(trouvée.quantite) || 0 : 0
  },
  set(val) {
    const propre = Math.max(0, Math.floor(Number(val) || 0))
    store.setQuantite(
      {
        idfilm: props.idfilm,
        salle: props.salle,
        heure: props.heure,
      },
      propre
    )
  },
})

function increment() {
  countTicket.value = countTicket.value + 1
}

function decrement() {
  if (countTicket.value <= 0) return
  countTicket.value = countTicket.value - 1
}

function onInputChange() {
  countTicket.value = countTicket.value
}
</script>

<template>
  <div class="seance">
    <p class="seance__salle">Salle : {{ salle }}</p>
    <p class="seance__heure">Heure : {{ heure }}</p>

    <div class="counterPlace">
      <button
        type="button"
        class="counterPlace__btn"
        :disabled="countTicket <= 0"
        @click="decrement"
      >
        -
      </button>

      <input
        type="number"
        min="0"
        step="1"
        v-model.number="countTicket"
        @change="onInputChange"
      />

      <button
        type="button"
        class="counterPlace__btn"
        @click="increment"
      >
        +
      </button>
    </div>

    <p class="seance__total">Places sélectionnées : {{ countTicket }}</p>
  </div>
</template>

<style scoped>
@import '@/assets/cinema.css';

.counterPlace {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.counterPlace input[type='number'] {
  width: 4rem;
  text-align: center;
}
</style>
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export function getCleSeance(seance) {
  if (seance.id !== undefined && seance.id !== null) {
    return `id:${seance.id}`
  }
  return `slot:${seance.idfilm}-${seance.salle}-${seance.heure}`
}

export const usePanierStore = defineStore('panier', () => {
  const seances = ref([])

  const nombreBillets = computed(() =>
    seances.value.reduce((acc, s) => acc + (Number(s.quantite) || 0), 0)
  )

  const nombreSeances = computed(() => seances.value.length)

  const montantTotal = computed(() =>
    seances.value.reduce(
      (acc, s) => acc + (Number(s.prix) || 0) * (Number(s.quantite) || 0),
      0
    )
  )

  function setQuantite(seance, quantite) {
    if (!seance) return

    const qte = Math.max(0, Math.floor(Number(quantite) || 0))
    const cle = getCleSeance(seance)
    const index = seances.value.findIndex((item) => getCleSeance(item) === cle)

    if (qte === 0) {
      if (index !== -1) {
        seances.value.splice(index, 1)
      }
      return
    }

    if (index !== -1) {
      seances.value[index].quantite = qte
    } else {
      seances.value.push({
        ...seance,
        quantite: qte,
      })
    }
  }

  function reserve(seance) {
    if (!seance) return
    const ajout = Math.max(1, Math.floor(Number(seance.quantite) || 1))
    const cle = getCleSeance(seance)
    const existante = seances.value.find((item) => getCleSeance(item) === cle)
    const actuelle = existante ? Number(existante.quantite) || 0 : 0
    setQuantite(seance, actuelle + ajout)
  }

  function cancel(seanceOrId) {
    const cibleCle =
      typeof seanceOrId === 'object' && seanceOrId !== null
        ? getCleSeance(seanceOrId)
        : `id:${seanceOrId}`

    seances.value = seances.value.filter((item) => getCleSeance(item) !== cibleCle)
  }

  function vider() {
    seances.value = []
  }

  return {
    seances,
    nombreBillets,
    nombreSeances,
    montantTotal,
    setQuantite,
    reserve,
    cancel,
    vider,
  }
})
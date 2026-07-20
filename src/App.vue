<script setup>
import { ref, computed } from 'vue'
import { bestand } from './bestand.js'
import SaalSerien from './components/SaalSerien.vue'
import SaalDokumentation from './components/SaalDokumentation.vue'
import SaalArchivkeller from './components/SaalArchivkeller.vue'

const currentSaal = ref('serien')

const karten = computed(() =>
  bestand.filter((karte) => karte.saal === currentSaal.value)
)
</script>

<template>
  <h1>Expedition Medienflügel</h1>

  <nav aria-label="Säle">
    <button type="button" :aria-pressed="currentSaal === 'serien'" @click="currentSaal = 'serien'">Serien</button>
    <button type="button" :aria-pressed="currentSaal === 'dokumentation'" @click="currentSaal = 'dokumentation'">Dokumentation</button>
    <button type="button" :aria-pressed="currentSaal === 'archivkeller'" @click="currentSaal = 'archivkeller'">Archivkeller</button>
  </nav>

  <SaalSerien v-if="currentSaal === 'serien'" :karten="karten" />
  <SaalDokumentation v-else-if="currentSaal === 'dokumentation'" :karten="karten" />
  <SaalArchivkeller v-else-if="currentSaal === 'archivkeller'" :karten="karten" />
</template>

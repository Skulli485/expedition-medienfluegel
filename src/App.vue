<script setup>
import { computed, ref } from 'vue'
import { bestand } from './bestand.js'
import SaalSerien from './components/SaalSerien.vue'
import SaalDokumentation from './components/SaalDokumentation.vue'
import SaalArchivkeller from './components/SaalArchivkeller.vue'
import StreamingDialog from './components/StreamingDialog.vue'

const basisPfad = import.meta.env.BASE_URL

const saele = [
  { id: 'serien', nummer: '01', bezeichnung: 'Serien', component: SaalSerien },
  { id: 'dokumentation', nummer: '02', bezeichnung: 'Dokumentation', component: SaalDokumentation },
  { id: 'archivkeller', nummer: '03', bezeichnung: 'Archivkeller', component: SaalArchivkeller }
]

const currentSaal = ref('serien')
const streamAuswahl = ref(null)

const aktiverSaal = computed(() => saele.find((saal) => saal.id === currentSaal.value))
const karten = computed(() => bestand.filter((karte) => karte.saal === currentSaal.value))

function zeigeStreamingDialog(auswahl) {
  streamAuswahl.value = auswahl
}
</script>

<template>
  <div class="archiv-shell">
    <header class="archiv-kopf">
      <div>
        <h1>Expedition Medienflügel</h1>
        <p>Digitales Bestandsarchiv für Serien und Dokumentationen</p>
      </div>
      <div class="archiv-emblem" aria-hidden="true">
        <img :src="`${basisPfad}medienfluegel-logo.png`" alt="" />
        <span class="inventar-marke">INV. MF-2026</span>
      </div>
    </header>

    <nav class="saal-navigation" aria-label="Säle">
      <button
        v-for="saal in saele"
        :key="saal.id"
        type="button"
        :aria-pressed="currentSaal === saal.id"
        @click="currentSaal = saal.id"
      >
        <span>{{ saal.nummer }}</span>
        {{ saal.bezeichnung }}
      </button>
    </nav>

    <main>
      <header class="saal-kopf">
        <h2>{{ aktiverSaal.bezeichnung }}</h2>
        <p aria-live="polite">{{ karten.length }} Medien · Saal {{ aktiverSaal.nummer }}</p>
      </header>

      <component
        :is="aktiverSaal.component"
        :karten="karten"
        :saal-nummer="aktiverSaal.nummer"
        @stream="zeigeStreamingDialog"
      />
    </main>

    <footer class="archiv-fuss">Ende des aktuellen Bestands · {{ bestand.length }} Medien inventarisiert</footer>
  </div>

  <StreamingDialog :auswahl="streamAuswahl" @close="streamAuswahl = null" />
</template>

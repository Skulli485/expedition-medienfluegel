<script setup>
import { computed } from 'vue'
import { streamingZiel } from '../streaming.js'

const props = defineProps({
  karte: { type: Object, required: true },
  index: { type: Number, required: true },
  saalNummer: { type: String, required: true }
})

const emit = defineEmits(['stream'])
const ziel = computed(() => streamingZiel(props.karte))
const signatur = computed(() => `${props.saalNummer}-${String(props.index + 1).padStart(3, '0')}`)

function auswaehlen() {
  emit('stream', { karte: props.karte, ziel: ziel.value })
}
</script>

<template>
  <li>
    <a class="medienakte" :href="ziel.url" @click.prevent="auswaehlen">
      <span class="signatur">{{ signatur }}</span>
      <img :src="karte.bild" :alt="`Poster von ${karte.titel}`" loading="lazy" />
      <div class="akten-daten">
        <h3>{{ karte.titel }}</h3>
        <dl>
          <dt>Genres</dt><dd>{{ karte.genres || 'unbekannt' }}</dd>
          <dt>Premiere</dt><dd>{{ karte.premiere || 'unbekannt' }}</dd>
          <dt>Sender</dt><dd>{{ karte.sender || 'unbekannt' }}</dd>
          <dt>Land</dt><dd>{{ karte.land || 'unbekannt' }}</dd>
          <dt>Bewertung</dt><dd class="bewertung">{{ karte.bewertung != null ? `${karte.bewertung}/10` : 'ohne Bewertung' }}</dd>
        </dl>
        <span class="stream-hinweis">Bei {{ ziel.anbieter }} suchen <span aria-hidden="true">↗</span></span>
      </div>
    </a>
  </li>
</template>

<script setup>
defineProps({
  karten: { type: Array, required: true }
})
</script>

<template>
  <section aria-labelledby="saal-keller-h">
    <h2 id="saal-keller-h">Archivkeller</h2>
    <p v-if="!karten.length">Keine Karten in diesem Saal.</p>
    <ul class="karten">
      <li v-for="karte in karten" :key="karte.id">
        <article>
          <img :src="karte.bild" :alt="`Poster von ${karte.titel}`" loading="lazy" />
          <h3>{{ karte.titel }}</h3>
          <dl>
            <dt>Genres</dt><dd>{{ karte.genres || 'unbekannt' }}</dd>
            <dt>Premiere</dt><dd>{{ karte.premiere || 'unbekannt' }}</dd>
            <dt>Sender</dt><dd>{{ karte.sender || 'unbekannt' }}</dd>
            <dt>Land</dt><dd>{{ karte.land || 'unbekannt' }}</dd>
            <dt>Bewertung</dt><dd>{{ karte.bewertung ?? 'ohne Bewertung' }}</dd>
          </dl>
        </article>
      </li>
    </ul>
  </section>
</template>

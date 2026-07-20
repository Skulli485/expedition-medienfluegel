<script setup>
import MedienKarte from './MedienKarte.vue'

defineProps({
  karten: { type: Array, required: true },
  saalNummer: { type: String, required: true }
})

defineEmits(['stream'])
</script>

<template>
  <section aria-label="Bestand im Dokumentationssaal">
    <p v-if="!karten.length" class="leerstand">Keine Medien in diesem Saal.</p>
    <ul v-else class="karten">
      <MedienKarte
        v-for="(karte, index) in karten"
        :key="karte.id"
        :karte="karte"
        :index="index"
        :saal-nummer="saalNummer"
        @stream="$emit('stream', $event)"
      />
    </ul>
  </section>
</template>

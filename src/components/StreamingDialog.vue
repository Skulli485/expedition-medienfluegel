<script setup>
import { nextTick, ref, watch } from 'vue'

const props = defineProps({
  auswahl: { type: Object, default: null }
})

defineEmits(['close'])
const dialog = ref(null)

watch(() => props.auswahl, async (auswahl) => {
  await nextTick()
  if (auswahl && dialog.value && !dialog.value.open) dialog.value.showModal()
  if (!auswahl && dialog.value?.open) dialog.value.close()
})

function schliessen() {
  if (dialog.value?.open) dialog.value.close()
}

function weiter() {
  window.open(props.auswahl.ziel.url, '_blank', 'noopener,noreferrer')
  schliessen()
}
</script>

<template>
  <dialog ref="dialog" class="stream-dialog" @close="$emit('close')" @click.self="schliessen">
    <div v-if="auswahl" class="dialog-inhalt">
      <span class="dialog-signatur">EXTERNER ZUGRIFF</span>
      <h2>Zu {{ auswahl.ziel.anbieter }} wechseln?</h2>
      <p>{{ auswahl.ziel.hinweis }}</p>
      <p class="dialog-notiz">Das Angebot kann sich je nach Region und Zeitpunkt ändern.</p>
      <div class="dialog-aktionen">
        <button type="button" class="sekundaer" @click="schliessen">Im Archiv bleiben</button>
        <button type="button" class="primaer" @click="weiter">Zu {{ auswahl.ziel.anbieter }}</button>
      </div>
    </div>
  </dialog>
</template>

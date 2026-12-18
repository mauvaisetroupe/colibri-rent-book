<script setup lang="ts">
import type { EditorType } from '@revolist/vue3-datagrid'
import { onMounted, ref } from 'vue'

// Editor of a grid cell holding one of a fixed list of labels (column `options`), the same <select> as the forms:
// opened on the cell, saved as soon as a label is chosen. Typing or pasting a label in the cell stays possible.

const props = defineProps<EditorType & { val?: unknown }>()

const options = (props.column.column as { options?: string[] }).options ?? []
const choix = ref(String(props.val ?? ''))
const liste = ref<HTMLSelectElement>()

onMounted(() => {
  liste.value?.focus()
  try {
    liste.value?.showPicker()
  } catch {
    // Not every browser opens a <select> by script: the list stays one click away
  }
})
</script>

<template>
  <select ref="liste" v-model="choix" class="grid-select" @change="save(choix)" @keydown.escape.stop="close()">
    <option v-if="!options.includes(choix)" :value="choix" disabled>{{ choix || '—' }}</option>
    <option v-for="o in options" :key="o" :value="o">{{ o }}</option>
  </select>
</template>

<style scoped>
.grid-select {
  width: 100%;
  height: 100%;
  font: inherit;
  border: none;
}
</style>

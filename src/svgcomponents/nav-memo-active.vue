<template>
  <svg viewBox="0 0 24 28">
    <path
      :fill="color || 'currentColor'"
      fill="none"
      fill-rule="nonzero"
      d="M24 1.21c0-.485-.438-.877-.978-.877h-5.457v10.271c0 .136-.167.22-.297.15L15.28 9.14a.215.215 0 0 0-.209.004l-1.708 1.591c-.13.076-.303-.007-.303-.146V.333H.978C.438.333 0 .725 0 1.21v25.249c0 .483.438.875.978.875h22.044c.54 0 .978-.392.978-.875V1.209Z"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'NavMemoActive',
  props: ['color'],
})
</script>

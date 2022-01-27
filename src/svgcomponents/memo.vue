<template>
  <svg viewBox="0 0 18 19">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#5286F7" />
        <stop offset="100%" stop-color="#5150E0" />
      </linearGradient>
    </defs>
    <path
      fill-rule="evenodd"
      d="M16 0a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h14ZM3.5 12a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm4.51.885-.09.008a.5.5 0 0 0 .09.992h7l.09-.008a.5.5 0 0 0-.09-.992ZM5.769 7.646a.5.5 0 0 0-.707 0l-1.9 1.9-.808-.81-.07-.058a.5.5 0 0 0-.638.765l1.517 1.517 2.606-2.606.057-.07a.5.5 0 0 0-.057-.638Zm2.24 1.24-.089.007a.5.5 0 0 0 .09.992h7l.09-.008a.5.5 0 0 0-.09-.992Zm-2.24-5.24a.5.5 0 0 0-.707 0l-1.9 1.9-.808-.81-.07-.058a.5.5 0 0 0-.638.765L3.163 6.96l2.606-2.606.057-.07a.5.5 0 0 0-.057-.638Zm2.24 1.24-.089.007a.5.5 0 0 0 .09.992h7l.09-.008a.5.5 0 0 0-.09-.992Z"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Memo',
  props: ['color'],
})
</script>

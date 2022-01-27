<template>
  <svg viewBox="0 0 16 15">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#5286F7" />
        <stop offset="100%" stop-color="#5150E0" />
      </linearGradient>
    </defs>
    <path
      fill-rule="evenodd"
      d="M14.163 1.27c-.055-.459-.141-.673-.494-.945l-.023-.017c-.193-.138-.608-.38-1.04-.287a1.592 1.592 0 0 0-1.039.768L7.98 7.283l-3.812 5.19 1.003.03.111.002c1.446 0 4.07-.733 4.433-4.119l4.045-5.839c.278-.358.46-.816.404-1.276Zm-3.35 7.552c-1.009 6.174-8.299 4.259-8.299 4.259l3.093-4.312C2.557 9.12 0 10.152 0 11.817 0 13.907 4.024 15 8 15s8-1.093 8-3.183c0-1.588-2.326-2.6-5.188-2.995Z"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'TableScalpel',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 50 46">
    <g fill="none" fill-rule="evenodd">
      <path
        stroke-opacity=".3"
        stroke-width="3"
        d="M23 1.5h25.5v43H23C11.126 44.5 1.5 34.874 1.5 23S11.126 1.5 23 1.5Z"
        opacity=".901"
        :fill="color || 'currentColor'"
        :stroke="color || 'currentColor'"
      />
      <path
        d="M35.469 18.149v2.653H22.746a3.056 3.056 0 0 0-.983-2.076c-1.182-1.068-3.097-1.118-4.232-1.035V14.64c-.07-.426-.314-.639-.733-.639s-.685.213-.798.639V30.33c.153.358.419.537.798.537.38 0 .624-.179.733-.537V28.01H35.47v2.322c.127.358.387.537.78.537.394 0 .644-.179.751-.537V18.15c-.138-.305-.388-.458-.75-.458-.363 0-.623.153-.781.458Z"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'MemoBedToggle',
  props: ['color'],
})
</script>

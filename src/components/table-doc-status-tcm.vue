<template>
  <svg viewBox="0 0 16 18">
    <g fill="none" fill-rule="evenodd">
      <path
        fill="url(#table-doc-status-tcm-a)"
        d="M13.999 0a2 2 0 0 1 2 2v8.224a5.452 5.452 0 0 0-4.14-1.877c-2.977 0-5.39 2.336-5.39 5.217 0 1.872 1.018 3.514 2.548 4.434H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h11.999ZM4.974 9.356h-2.45l-.096.008a.591.591 0 0 0 .096 1.174h2.45l.096-.008a.591.591 0 0 0-.096-1.174ZM7.7 6.633H2.524l-.092.004a.59.59 0 0 0 .092 1.176h5.175l.092-.003a.59.59 0 0 0-.092-1.177Zm1.817-2.725H2.524l-.09.007a.592.592 0 0 0 .09 1.174h6.99l.096-.008a.591.591 0 0 0-.094-1.173Z"
      />
      <path
        fill="url(#table-doc-status-tcm-b)"
        d="M11.75 9.5a4.25 4.25 0 1 1 0 8.5 4.25 4.25 0 0 1 0-8.5Zm1.507 1.7L9.5 14.881V16.2h1.347l3.653-3.782-1.243-1.218Z"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'TableDocStatusTcm',
  props: ['color'],
})
</script>

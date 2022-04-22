<template>
  <svg viewBox="0 0 35 35">
    <g fill="none" fill-rule="evenodd" transform="translate(4 4)">
      <rect
        width="31"
        height="31"
        x="-2"
        y="-2"
        fill="#86DE47"
        stroke="#86DE47"
        stroke-opacity=".2"
        stroke-width="4"
        rx="8"
      />
      <path
        fill="#FFF"
        fill-rule="nonzero"
        d="M22 13.574v2.572c0 .05-.006.105-.015.154a.693.693 0 0 1 .015.153v2.774c0 .426-.363.771-.81.771-.446 0-.81-.345-.81-.77v-2.311H6.62v2.312c0 .425-.364.771-.81.771-.447 0-.81-.346-.81-.77V8.77c0-.424.363-.77.81-.77.446 0 .81.346.81.77v4.804h3.56V11.26c0-.425.364-.77.81-.77h10.2c.447 0 .81.345.81.77v2.313Zm-13.503-.462c-.758 0-1.376-.584-1.376-1.31 0-.722.614-1.31 1.376-1.31.762 0 1.376.585 1.376 1.31 0 .724-.614 1.31-1.376 1.31Z"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskYcSea',
  props: ['color'],
})
</script>

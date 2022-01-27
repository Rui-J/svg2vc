<template>
  <svg viewBox="0 0 34 34">
    <defs>
      <linearGradient x1="84.356%" x2="19.868%" y1="0%" y2="81.418%">
        <stop offset="0%" stop-color="#B6B0FD" />
        <stop offset="100%" stop-color="#969BFF" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="evenodd">
      <path
        d="M0 0h30a4 4 0 0 1 4 4v30H24C10.745 34 0 23.255 0 10V0Z"
        :fill="color || 'currentColor'"
      />
      <path
        d="M15.881 11V8h5.964v3h4.473v4.5h-14.91V11h10.437-5.964Zm7.455 15v-4.5h-1.491V26h-2.236v-4.5h-1.491V26H15.88v-4.5h-1.49V26H11l.409-1.552V17h14.909v7.536L26.75 26h-3.414Z"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Clear',
  props: ['color'],
})
</script>

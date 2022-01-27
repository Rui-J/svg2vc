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
        d="M27.152 20.341a1.5 1.5 0 0 1-.192 2.113l-5.36 4.467a2.5 2.5 0 0 1-3.2 0l-5.36-4.467a1.5 1.5 0 0 1 1.92-2.305l5.04 4.2 5.04-4.2a1.5 1.5 0 0 1 2.112.192ZM18.4 6.381a2.5 2.5 0 0 1 3.2 0l5.36 4.467a1.5 1.5 0 0 1-1.92 2.304L20 8.952l-5.04 4.2a1.5 1.5 0 0 1-1.92-2.304Z"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Unflod',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 120 120">
    <g fill="none" fill-rule="evenodd">
      <circle cx="60" cy="60" r="60" fill="#FFEFE0" />
      <ellipse
        cx="59.385"
        cy="59.718"
        fill="url(#message-default-alert-a)"
        rx="43.385"
        ry="41.385"
      />
      <path
        fill="#FFF"
        fill-rule="nonzero"
        stroke="#FF8541"
        stroke-width="2"
        d="M59 34a3 3 0 0 1 3 3v1.255c7.403 1.397 13 7.863 13 15.627v17.893h.012a1.988 1.988 0 1 1 0 3.976H42.988a1.988 1.988 0 1 1 0-3.976H43V53.882c0-7.765 5.597-14.23 13-15.627V37a3 3 0 0 1 3-3Zm6.923 16.615a2.77 2.77 0 0 0-2.77 2.77v7.384a2.77 2.77 0 1 0 5.54 0v-7.384a2.77 2.77 0 0 0-2.77-2.77ZM59 85.692c-4.418 0-8-3.56-8-7.952h16c0 4.392-3.582 7.952-8 7.952Z"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'MessageDefaultAlert',
  props: ['color'],
})
</script>

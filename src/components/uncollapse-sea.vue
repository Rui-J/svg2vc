<template>
  <svg viewBox="0 0 42 42">
    <g fill="none" fill-rule="evenodd">
      <g transform="translate(6 4)">
        <use
          xlink:href="#uncollapse-sea-a"
          fill="#000"
          filter="url(#uncollapse-sea-b)"
        />
        <use
          xlink:href="#uncollapse-sea-a"
          fill="#C6DEFF"
          stroke="url(#uncollapse-sea-c)"
          stroke-width="2"
        />
      </g>
      <path
        fill="url(#uncollapse-sea-d)"
        fill-rule="nonzero"
        d="M2976.24 1251h16.52c.685 0 1.24.672 1.24 1.5 0 .78-.491 1.42-1.12 1.493l-.12.007h-16.52c-.685 0-1.24-.672-1.24-1.5 0-.78.491-1.42 1.12-1.493l.12-.007h16.52Zm.01-5h7.5c.69 0 1.25.672 1.25 1.5 0 .78-.496 1.42-1.13 1.493l-.12.007h-7.5c-.69 0-1.25-.672-1.25-1.5 0-.78.496-1.42 1.13-1.493l.12-.007h7.5Zm15.268-10 .145.006c.763.062 1.36.613 1.36 1.282v6.173l.858-1.08.103-.095a1.199 1.199 0 0 1 1.664.125c.48.526.468 1.365-.028 1.874l-4.065 4.715-4.167-4.716-.094-.105a1.385 1.385 0 0 1 .05-1.768l.1-.099a1.198 1.198 0 0 1 1.668.053l.899 1.098v-6.175l.008-.124c.073-.653.716-1.164 1.499-1.164Zm-15.268 5h7.5c.69 0 1.25.672 1.25 1.5 0 .78-.496 1.42-1.13 1.493l-.12.007h-7.5c-.69 0-1.25-.672-1.25-1.5 0-.78.496-1.42 1.13-1.493l.12-.007h7.5Zm0-5h7.5c.69 0 1.25.672 1.25 1.5 0 .78-.496 1.42-1.13 1.493l-.12.007h-7.5c-.69 0-1.25-.672-1.25-1.5 0-.78.496-1.42 1.13-1.493l.12-.007h7.5Z"
        transform="matrix(.85 0 0 .85 -2515.95 -1040.65)"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'UncollapseSea',
  props: ['color'],
})
</script>

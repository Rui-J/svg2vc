<template>
  <svg viewBox="0 0 42 42">
    <g fill="none" fill-rule="evenodd">
      <g transform="translate(6 4)">
        <use xlink:href="#bell-sea-a" fill="#000" filter="url(#bell-sea-b)" />
        <use
          xlink:href="#bell-sea-a"
          fill="#C6DEFF"
          stroke="url(#bell-sea-c)"
          stroke-width="2"
        />
      </g>
      <path
        fill="url(#bell-sea-d)"
        fill-rule="nonzero"
        d="M14.815 7c.279 0 .557.247.61.518l.01.09v.914c2.866.297 5.144 2.69 5.26 5.557l.004.228v3.273l.852 1.979c.216.355-.039.776-.452.83l-.09.007H8.62c-.434 0-.732-.398-.581-.76l.039-.077.852-1.98v-3.272c0-2.967 2.205-5.355 5.04-5.757l.224-.028V7.61c0-.305.31-.609.62-.609Zm2.074 10.667a.593.593 0 1 0 0 1.185.593.593 0 0 0 0-1.185Zm.003-5.241a.5.5 0 0 0-.495.407l-.008.09-.017 3.097.008.09a.5.5 0 0 0 .984.005l.008-.09.017-3.096-.008-.09a.5.5 0 0 0-.49-.413Z"
        transform="translate(6 4)"
      />
      <path
        fill="url(#bell-sea-e)"
        fill-rule="nonzero"
        d="M14.815 21.782c-.62 0-1.084-.456-1.084-1.065h-1.239C12.492 22.01 13.5 23 14.815 23s2.323-.99 2.323-2.283h-1.24c0 .609-.464 1.065-1.083 1.065Z"
        transform="translate(6 4)"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'BellSea',
  props: ['color'],
})
</script>

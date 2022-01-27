<template>
  <svg viewBox="0 0 32 32">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="0%" y2="99.679%">
        <stop offset="0%" stop-color="#F0A02B" />
        <stop offset="100%" stop-color="#F1D157" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="evenodd">
      <circle
        cx="16"
        cy="16"
        r="16"
        fill-rule="nonzero"
        :fill="color || 'currentColor'"
      />
      <path
        fill-rule="nonzero"
        d="M16.298 10.504c.863.002 1.642-.545 1.974-1.387.332-.841.15-1.81-.46-2.456a2.052 2.052 0 0 0-2.324-.49c-.798.348-1.318 1.17-1.318 2.08 0 1.243.952 2.25 2.128 2.253Zm7.431 7.022-4.465-5.828a1.005 1.005 0 0 0-.327-.283 1.012 1.012 0 0 0-.81-.085c-.27.087-.496.283-.629.546l-.04.084-1.488 3.048-1.617-1.08a.995.995 0 0 0-.754-.125l-4.167.932c-.546.157-.881.736-.764 1.32.117.585.647.97 1.206.88l3.284-.733 1.984 1.513h-2.63a.729.729 0 0 0-.153 0c-.278.012-.54.14-.73.356l-3.377 3.854a1.171 1.171 0 0 0 .087 1.55c.416.41 1.062.403 1.47-.015l3.086-3.493h3.884c.307 0 .599-.136.804-.377v-.032c.055-.07.102-.147.139-.23l2.058-3.373 2.292 2.985c.232.336.62.51 1.01.451.39-.058.718-.337.853-.727.135-.39.056-.828-.206-1.138Z"
        :fill="color || 'currentColor'"
      />
      <rect width="19" height="1" x="6.5" y="23.5" stroke="#FFF" rx=".5" />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskFall',
  props: ['color'],
})
</script>

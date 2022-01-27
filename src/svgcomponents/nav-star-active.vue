<template>
  <svg viewBox="0 0 28 28">
    <defs>
      <linearGradient x1="84.356%" x2="19.868%" y1="3.508%" y2="79.214%">
        <stop offset="0%" stop-color="#218AFF" />
        <stop offset="100%" stop-color="#6C3FFE" />
      </linearGradient>
      <linearGradient x1="84.356%" x2="19.868%" y1="23.403%" y2="66.713%">
        <stop offset="0%" stop-color="#218AFF" />
        <stop offset="100%" stop-color="#6C3FFE" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="nonzero">
      <path
        d="M27.578 11.458c.841-.845.352-2.291-.827-2.447l-7.204-.951a1.428 1.428 0 0 1-1.091-.775L15.151.786C14.61-.278 13.09-.257 12.58.821L9.453 7.41a1.434 1.434 0 0 1-1.07.803l-7.172 1.15c-1.175.187-1.626 1.647-.76 2.467l5.272 5.022c.341.325.503.802.43 1.27l-1.13 7.21c-.187 1.18 1.055 2.06 2.1 1.491l6.381-3.48a1.425 1.425 0 0 1 1.334-.017l6.476 3.306c1.059.541 2.277-.374 2.062-1.548l-1.327-7.175a1.455 1.455 0 0 1 .394-1.28l5.135-5.17Z"
        transform="translate(0 .556)"
        :fill="color || 'currentColor'"
      />
      <path
        d="M24.96 7.393c.382-.027.57-.534.322-.86L23.368 5.15a.569.569 0 0 1-.097-.47l.586-1.544c.097-.416-.271-.776-.623-.61l-2.142 1.023a.411.411 0 0 1-.426-.042l-1.958-1.424c-.321-.23-.737.053-.706.481 0 .004.264 1.624 1.69 3.544.974 1.26 5.268 1.286 5.268 1.286Z"
        transform="translate(0 .556)"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'NavStarActive',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 30 28">
    <defs>
      <linearGradient x1="84.356%" x2="19.868%" y1="9.5%" y2="75.449%">
        <stop offset="0%" stop-color="#218AFF" />
        <stop offset="100%" stop-color="#6C3FFE" />
      </linearGradient>
    </defs>
    <path
      fill-rule="nonzero"
      d="M14.126.192a1.032 1.032 0 0 1 1.184-.01l14.246 9.794c.827.569.422 1.858-.584 1.858H25.16V23.62c0 1.86-1.531 3.38-3.403 3.38H8.347c-1.872 0-3.404-1.52-3.404-3.38V11.834H1.03c-.997 0-1.41-1.269-.6-1.847ZM15 14.464c-.802 0-1.452.65-1.452 1.452v5.775a1.452 1.452 0 1 0 2.904 0v-5.775c0-.802-.65-1.452-1.452-1.452Z"
      transform="translate(0 .111)"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'NavHomeActive',
  props: ['color'],
})
</script>

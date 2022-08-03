<template>
  <svg viewBox="0 0 66 97">
    <g fill="none" fill-rule="evenodd">
      <path fill="url(#energy-a)" d="M0 0h66v97H0z" opacity=".361" />
      <path
        stroke="url(#energy-b)"
        stroke-linecap="round"
        stroke-width="1.5"
        d="M49.37 48.112c.011-10.642-8.647-19.26-19.338-19.249-10.691.011-19.367 8.647-19.378 19.289"
        opacity=".795"
        transform="scale(1 -1) rotate(12 398.885 23.786)"
      />
      <path
        stroke="url(#energy-c)"
        stroke-linecap="round"
        stroke-width="1.5"
        d="M41.13 29.568c.023-10.653-8.615-19.27-19.295-19.246-10.68.024-19.357 8.678-19.38 19.331"
        opacity=".795"
        transform="scale(-1 1) rotate(40 -2.5 -46.754)"
      />
      <path
        stroke="url(#energy-d)"
        stroke-linecap="round"
        d="M12 45c8.284 0 15-6.94 15-15.5C27 20.94 20.284 14 12 14"
        opacity=".301"
        transform="rotate(180 22 29.5)"
      />
      <path
        stroke="url(#energy-e)"
        stroke-linecap="round"
        d="M28 46c9.389 0 17-7.611 17-17s-7.611-17-17-17"
        opacity=".803"
        transform="translate(5)"
      />
      <use
        xlink:href="#energy-f"
        fill="#000"
        filter="url(#energy-g)"
        opacity=".499"
        transform="translate(5)"
      />
      <path
        fill="url(#energy-h)"
        d="m19.856 4.933-3.002-4.5A1.027 1.027 0 0 0 15.998 0h-12c-.362 0-.68.173-.857.436L.143 4.933a.827.827 0 0 0 .084 1.033l8.999 9.894.002.002c.183.199.46.328.772.328s.588-.127.773-.328l9-9.894a.827.827 0 0 0 .083-1.035Zm-4.01.48-5.203 5.706a.819.819 0 0 1-.6.257c-.015.002-.03 0-.046 0-.014 0-.029.002-.046 0a.831.831 0 0 1-.6-.257L4.152 5.413c-.279-.305-.228-.754.11-1.005a.855.855 0 0 1 1.118.1L10 9.575l4.62-5.067a.855.855 0 0 1 1.116-.099c.34.249.39.698.11 1.003Z"
        transform="translate(23 21.5)"
      />
      <path fill="url(#energy-i)" d="M0 0h66v2H0z" />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Energy',
  props: ['color'],
})
</script>

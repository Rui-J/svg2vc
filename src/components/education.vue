<template>
  <svg viewBox="0 0 66 97">
    <g fill="none" fill-rule="evenodd">
      <path fill="url(#education-a)" d="M0 0h66v97H0z" opacity=".361" />
      <path
        stroke="url(#education-b)"
        stroke-linecap="round"
        stroke-width="1.5"
        d="M49.37 48.112c.011-10.642-8.647-19.26-19.338-19.249-10.691.011-19.367 8.647-19.378 19.289"
        opacity=".795"
        transform="scale(1 -1) rotate(12 398.885 23.786)"
      />
      <path
        stroke="url(#education-c)"
        stroke-linecap="round"
        stroke-width="1.5"
        d="M41.13 29.568c.023-10.653-8.615-19.27-19.295-19.246-10.68.024-19.357 8.678-19.38 19.331"
        opacity=".795"
        transform="scale(-1 1) rotate(40 -2.5 -46.754)"
      />
      <path
        stroke="url(#education-d)"
        stroke-linecap="round"
        d="M12 45c8.284 0 15-6.94 15-15.5C27 20.94 20.284 14 12 14"
        opacity=".801"
        transform="rotate(180 22 29.5)"
      />
      <path
        stroke="url(#education-e)"
        stroke-linecap="round"
        d="M28 46c9.389 0 17-7.611 17-17s-7.611-17-17-17"
        opacity=".801"
        transform="translate(5)"
      />
      <use
        xlink:href="#education-f"
        fill="#000"
        filter="url(#education-g)"
        opacity=".499"
        transform="translate(5)"
      />
      <path
        fill="url(#education-h)"
        d="M32.825 33.164a.425.425 0 0 0 .353 0l6.017-2.814v4.032a.407.407 0 0 1-.228.366l-5.782 2.873a.406.406 0 0 1-.368 0l-7.32-2.87a.407.407 0 0 1-.228-.366V30.35l7.556 2.814Zm8.93-7.413v11.156c0 .42-.345.76-.77.76a.765.765 0 0 1-.77-.76V26.063l-1.023.235v2.799l-6.19 2.896-7.733-2.896v-2.89l-2.004-.638a.407.407 0 0 1 0-.762l9.583-3.778a.414.414 0 0 1 .304 0l9.586 3.778a.409.409 0 0 1 0 .762l-.983.182Z"
      />
      <path fill="url(#education-i)" d="M0 0h66v2H0z" />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Education',
  props: ['color'],
})
</script>

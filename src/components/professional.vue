<template>
  <svg viewBox="0 0 66 97">
    <g fill="none" fill-rule="evenodd">
      <path fill="url(#professional-a)" d="M0 0h66v97H0z" opacity=".361" />
      <path
        stroke="url(#professional-b)"
        stroke-linecap="round"
        d="M49.37 48.112c.011-10.642-8.647-19.26-19.338-19.249-10.691.011-19.367 8.647-19.378 19.289"
        opacity=".803"
        transform="scale(1 -1) rotate(12 398.885 23.786)"
      />
      <path
        stroke="url(#professional-c)"
        stroke-linecap="round"
        d="M41.13 29.568c.023-10.653-8.615-19.27-19.295-19.246-10.68.024-19.357 8.678-19.38 19.331"
        opacity=".803"
        transform="scale(-1 1) rotate(40 -2.5 -46.754)"
      />
      <path
        stroke="url(#professional-d)"
        stroke-linecap="round"
        d="M12 45c8.284 0 15-6.94 15-15.5C27 20.94 20.284 14 12 14"
        opacity=".3"
        transform="rotate(180 22 29.5)"
      />
      <path
        stroke="url(#professional-e)"
        stroke-linecap="round"
        d="M28 46c9.389 0 17-7.611 17-17s-7.611-17-17-17"
        opacity=".803"
        transform="translate(5)"
      />
      <use
        xlink:href="#professional-f"
        fill="#000"
        filter="url(#professional-g)"
        opacity=".499"
        transform="translate(5)"
      />
      <path
        fill="url(#professional-h)"
        d="M8.167 3.778c2.538.075 4.09 1.666 4.17 1.93.618 2.044 1.175 3.925.387 4.993-.621.842-1.237 1.67-1.953 1.92a39.537 39.537 0 0 1 1.778-.016 3.11 3.11 0 0 1 3.041 2.617l.245 1.526a.889.889 0 0 1-.878 1.03H1.043a.889.889 0 0 1-.878-1.03l.246-1.526a3.037 3.037 0 0 1 2.998-2.555l2.008.001c-.187-.064-.368-.15-.562-.223C3.159 11.803 2.87 9.966 3.236 8c.177-.948.397-1.787.542-2.293.238-.24 1.851-2.006 4.389-1.93Zm.966 1.1C6.22 6.988 5.566 6.016 5.203 6.52c.009 2.728.525 3.5 1.497 4.319.258.845-.082 1.596-.382 1.839l-.004-.011c.87 1.645 1.47 2.468 1.797 2.468.639 0 1.581-1.909 1.944-2.468-.397-.349-.662-.792-.459-1.828.75-.58.81-.628 1.141-1.572.33-.945.318-2.747.318-2.747S9.457 5.716 9.133 4.88Zm3.107-3.301.004.003v3.626c.047.06-1.48-1.76-4.248-1.71-2.599.046-4.082 1.596-4.175 1.732V1.61c4.066-3.516 8.275-.15 8.42-.032ZM8.35.774H7.74v.755h-.749v.602h.75v.755h.608v-.755h.78v-.602h-.78V.774Z"
        transform="translate(25 20)"
      />
      <path fill="url(#professional-i)" d="M0 0h66v2H0z" />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Professional',
  props: ['color'],
})
</script>

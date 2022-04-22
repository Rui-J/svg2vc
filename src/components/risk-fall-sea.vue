<template>
  <svg viewBox="0 0 35 35">
    <g fill="none" fill-rule="evenodd" transform="translate(4 4)">
      <rect
        width="31"
        height="31"
        x="-2"
        y="-2"
        fill="#42DCB7"
        stroke="#42DCB7"
        stroke-opacity=".2"
        stroke-width="4"
        rx="8"
      />
      <g transform="translate(6 6)">
        <path
          fill="#FFF"
          fill-rule="nonzero"
          d="M7.765 3.601a1.75 1.75 0 0 0 1.619-1.109A1.84 1.84 0 0 0 9.007.53 1.713 1.713 0 0 0 7.1.137 1.802 1.802 0 0 0 6.02 1.8c0 .992.78 1.798 1.745 1.8Zm6.094 5.615-3.662-4.66a.819.819 0 0 0-.268-.226.849.849 0 0 0-.664-.068.877.877 0 0 0-.516.436l-.032.067-1.22 2.437-1.327-.863a.834.834 0 0 0-.619-.1l-3.417.745a.902.902 0 0 0-.627 1.056c.096.467.53.776.99.703l2.692-.586 1.628 1.21H4.66a.613.613 0 0 0-.126 0 .848.848 0 0 0-.598.285l-2.77 3.081a.92.92 0 0 0 .071 1.24.857.857 0 0 0 1.206-.013l2.53-2.793H8.16a.872.872 0 0 0 .66-.301v-.025a.841.841 0 0 0 .113-.185l1.689-2.696 1.88 2.387c.19.268.508.406.828.36a.88.88 0 0 0 .699-.582.92.92 0 0 0-.169-.909Z"
        />
        <rect width="15" height="1" x=".5" y="13.5" stroke="#FFF" rx=".5" />
      </g>
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskFallSea',
  props: ['color'],
})
</script>

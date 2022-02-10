<template>
  <svg viewBox="0 0 32 32">
    <g fill="none" fill-rule="evenodd">
      <circle
        cx="16"
        cy="16"
        r="16"
        fill-rule="nonzero"
        :fill="color || 'currentColor'"
      />
      <g transform="translate(8 9)" :fill="color || 'currentColor'">
        <path
          d="M5.844 0c.88 0 1.593.714 1.593 1.594v12.75a1.594 1.594 0 0 1-3.187 0V3.187H1.594a1.594 1.594 0 0 1 0-3.187h4.25ZM10.094 0C9.214 0 8.5.714 8.5 1.594v10.625a1.594 1.594 0 0 0 3.188 0V3.187h2.656a1.594 1.594 0 0 0 0-3.187h-4.25Z"
        />
        <rect
          width="17"
          height="4.25"
          y="5.313"
          rx="2"
          :stroke="color || 'currentColor'"
        />
      </g>
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskConduit',
  props: ['color'],
})
</script>

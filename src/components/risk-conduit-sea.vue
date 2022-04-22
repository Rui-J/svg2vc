<template>
  <svg viewBox="0 0 35 35">
    <g fill="none" fill-rule="evenodd" transform="translate(4 4)">
      <rect
        width="31"
        height="31"
        x="-2"
        y="-2"
        fill="#C253FF"
        stroke="#C253FF"
        stroke-opacity=".2"
        stroke-width="4"
        rx="8"
      />
      <g fill="#FFF" fill-rule="nonzero">
        <path
          d="M12.437 15.062v4.282a1.594 1.594 0 0 1-3.187 0v-4.282h3.187Zm0-4.25v3.25H9.25v-3.25h3.187ZM10.844 5c.88 0 1.594.714 1.594 1.594l-.001 3.218H9.25V8.187H6.594a1.594 1.594 0 0 1 0-3.187h4.25ZM14 15.062v4.282a1.594 1.594 0 0 0 3.188 0v-4.282H14Zm0-4.25v3.25h3.188v-3.25H14ZM15.594 5C14.714 5 14 5.714 14 6.594v3.218h3.188V8.187h2.656a1.594 1.594 0 0 0 0-3.187h-4.25Z"
        />
      </g>
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskConduitSea',
  props: ['color'],
})
</script>

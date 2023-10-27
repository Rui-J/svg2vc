<template>
  <svg viewBox="0 0 14 13">
    <g
      fill-rule="nonzero"
      stroke-width=".5"
      :fill="color || 'currentColor'"
      :stroke="color || 'currentColor'"
    >
      <path
        d="M6.373 9.473a.248.248 0 0 1-.177-.074L4.563 7.765a.248.248 0 0 1 0-.35L11.018.96a.871.871 0 0 1 1.23 0l.756.757c.338.34.338.889 0 1.229L6.55 9.4a.248.248 0 0 1-.176.072ZM5.089 7.59l1.284 1.283 6.289-6.289a.37.37 0 0 0 0-.526l-.745-.757a.37.37 0 0 0-.526 0L5.089 7.589Z"
      />
      <path
        d="M1.47 12.304c-.24 0-.48-.02-.716-.062a.248.248 0 0 1-.134-.42l4.176-4.176a.248.248 0 0 1 .35 0l.812.812a.248.248 0 0 1 0 .35l-.633.633.107.44a.248.248 0 0 1-.067.233l-.993.98a4.114 4.114 0 0 1-2.903 1.21Zm-.13-.497a3.62 3.62 0 0 0 2.684-1.06l.884-.884-.104-.437a.248.248 0 0 1 .064-.233l.564-.554-.462-.462-3.63 3.63Z"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'StateOperation',
  props: ['color'],
})
</script>

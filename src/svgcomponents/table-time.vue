<template>
  <svg viewBox="0 0 16 16">
    <path
      :fill="color || 'currentColor'"
      fill="none"
      fill-rule="evenodd"
      d="M8 0C3.586 0 0 3.586 0 8s3.586 8 8 8 8-3.586 8-8-3.586-8-8-8Zm3.304 9.28H7.435V3.652c0-.31.254-.565.565-.565.31 0 .565.254.565.565V8.15h2.739c.31 0 .564.254.564.564 0 .31-.254.565-.564.565Z"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'TableTime',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 16 18">
    <path
      :fill="color || 'currentColor'"
      fill-rule="evenodd"
      d="m13.684 2.226-.052-.047C12.158.805 10.21 0 8 0 5.79 0 3.842.805 2.368 2.132l-.052.094C.895 3.553 0 5.4 0 7.436c0 2.038.895 3.885 2.316 5.211l.052.048L8 18l5.632-5.258.052-.047C15.105 11.368 16 9.52 16 7.437c0-2.037-.895-3.884-2.316-5.21ZM8 10c-1.642 0-3-1.364-3-3 0-.71.226-1.31.623-1.8C6.189 4.49 7.038 4 8 4c1.642 0 3 1.364 3 3s-1.358 3-3 3Z"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'IotLocation',
  props: ['color'],
})
</script>

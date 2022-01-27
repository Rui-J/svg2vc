<template>
  <svg viewBox="0 0 16 18">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#5286F7" />
        <stop offset="100%" stop-color="#5150E0" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="evenodd">
      <rect
        width="15.999"
        height="17.999"
        rx="2"
        :fill="color || 'currentColor'"
      />
      <path
        d="M6.956 9.356H2.91c-.539 0-.976.265-.976.591 0 .326.437.591.976.591h4.047c.54 0 .977-.265.977-.59 0-.327-.438-.592-.977-.592ZM9.14 6.633H2.678c-.271-.008-.525.101-.664.289a.488.488 0 0 0 0 .603c.14.187.393.296.664.288h6.464c.27.008.524-.101.663-.288a.488.488 0 0 0 0-.603c-.139-.188-.395-.299-.663-.289ZM11.212 3.908H2.656c-.258 0-.497.113-.626.295a.5.5 0 0 0 0 .59c.13.184.368.295.626.295h8.554c.4 0 .723-.264.723-.59 0-.325-.324-.59-.72-.59Z"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'TableDoc',
  props: ['color'],
})
</script>

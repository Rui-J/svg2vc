<template>
  <svg viewBox="0 0 42 42">
    <g fill="none" fill-rule="evenodd">
      <g transform="translate(6 4)">
        <use
          xlink:href="#collapse-sea-a"
          fill="#000"
          filter="url(#collapse-sea-b)"
        />
        <use
          xlink:href="#collapse-sea-a"
          fill="#C6DEFF"
          stroke="url(#collapse-sea-c)"
          stroke-width="2"
        />
      </g>
      <path
        fill="url(#collapse-sea-d)"
        fill-rule="nonzero"
        d="M21.402 19.143c.555 0 1.005.544 1.005 1.214 0 .67-.45 1.214-1.005 1.214H8.005C7.45 21.571 7 21.028 7 20.357c0-.67.45-1.214 1.005-1.214Zm-7.307-4.048c.56 0 1.014.544 1.014 1.215 0 .67-.454 1.214-1.014 1.214H8.014C7.454 17.524 7 16.98 7 16.31c0-.671.454-1.215 1.014-1.215ZM20.41 7l3.283 3.817c.4.412.41 1.091.023 1.517a.968.968 0 0 1-1.428.024l-.693-.874v4.997c0 .537-.473.98-1.083 1.037l-.132.006c-.672 0-1.217-.467-1.217-1.043v-4.999l-.727.889a.966.966 0 0 1-1.34.048l-.087-.085a1.12 1.12 0 0 1 .035-1.517L20.41 7Zm-6.315 4.048c.56 0 1.014.543 1.014 1.214 0 .67-.454 1.214-1.014 1.214H8.014c-.56 0-1.014-.543-1.014-1.214 0-.67.454-1.214 1.014-1.214Zm0-4.048c.56 0 1.014.544 1.014 1.214 0 .67-.454 1.215-1.014 1.215H8.014C7.454 9.429 7 8.885 7 8.214 7 7.544 7.454 7 8.014 7Z"
        transform="translate(6 4)"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'CollapseSea',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 43 43">
    <g fill="none" fill-rule="evenodd">
      <g fill-rule="nonzero" transform="translate(1)">
        <use xlink:href="#turn-sea-a" fill="#000" filter="url(#turn-sea-b)" />
        <use xlink:href="#turn-sea-a" fill="url(#turn-sea-c)" />
        <use xlink:href="#turn-sea-a" fill="#000" filter="url(#turn-sea-d)" />
      </g>
      <g filter="url(#turn-sea-e)" transform="translate(1)">
        <g filter="url(#turn-sea-f)" transform="translate(11 11)">
          <path
            fill="#000"
            fill-rule="nonzero"
            d="M19.678 7.41c.46 0 .875-.282 1.052-.715.176-.432.078-.93-.247-1.262L15.272.132a.436.436 0 0 0-.625 0l-.985 1.002a.455.455 0 0 0 0 .635l3.268 3.325H.436A.44.44 0 0 0 0 5.538v1.428a.44.44 0 0 0 .436.444h19.242Zm.88 4.18H1.322c-.46 0-.875.282-1.051.715-.177.432-.08.93.246 1.262l5.212 5.301a.436.436 0 0 0 .624 0l.986-1.002a.455.455 0 0 0 0-.635L4.07 13.906h16.488a.445.445 0 0 0 .442-.45V12.04a.446.446 0 0 0-.442-.449Z"
          />
        </g>
      </g>
      <g fill="#FFF" transform="translate(5 4)">
        <circle cx="1.5" cy="10.5" r="1.5" />
        <rect width="3" height="7" rx="1.5" />
      </g>
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'TurnSea',
  props: ['color'],
})
</script>

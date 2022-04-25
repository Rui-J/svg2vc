<template>
  <svg viewBox="0 0 16 18">
    <defs>
      <filter id="table-doc-a" color-interpolation-filters="auto">
        <feColorMatrix
          in="SourceGraphic"
          values="0 0 0 0 1.000000 0 0 0 0 1.000000 0 0 0 0 1.000000 0 0 0 1.000000 0"
        />
      </filter>
    </defs>
    <g
      fill="none"
      fill-rule="evenodd"
      filter="url(#table-doc-a)"
      transform="translate(-841 -142)"
    >
      <path
        d="M13.999 0a2 2 0 0 1 2 2v13.999a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h11.999ZM6.956 9.356H2.91l-.122.004c-.482.037-.854.286-.854.587 0 .326.437.591.976.591h4.047l.123-.004c.481-.037.854-.286.854-.587 0-.326-.438-.591-.977-.591Zm2.185-2.723H2.677l-.115.004a.77.77 0 0 0-.549.285.488.488 0 0 0 0 .603c.14.187.393.296.664.288h6.464l.114-.003a.77.77 0 0 0 .55-.285.488.488 0 0 0 0-.603c-.14-.188-.396-.299-.664-.289Zm2.071-2.725H2.656l-.11.007a.746.746 0 0 0-.516.288.5.5 0 0 0 0 .59c.13.184.368.295.626.295h8.554l.107-.006c.349-.042.616-.288.616-.585 0-.324-.324-.589-.72-.589Z"
        transform="translate(841 142)"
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

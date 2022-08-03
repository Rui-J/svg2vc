<template>
  <svg viewBox="0 0 40 44">
    <g fill="none" fill-rule="evenodd">
      <g opacity=".513">
        <path
          fill="url(#distribution-education-a)"
          d="M0 10.131 20.142 0 40 10.131 20.03 20z"
        />
        <path
          fill="url(#distribution-education-b)"
          d="m0 10 20 10.12V44L0 34.79z"
        />
        <path
          fill="url(#distribution-education-c)"
          d="m20 10 20 10.12V44l-20-9.21z"
          transform="matrix(-1 0 0 1 60 0)"
        />
      </g>
      <path
        fill="url(#distribution-education-d)"
        fill-rule="nonzero"
        d="M11.79 14.597a.51.51 0 0 0 .423 0l7.221-3.376v4.837a.488.488 0 0 1-.274.44l-6.937 3.447a.488.488 0 0 1-.442 0L2.997 16.5a.488.488 0 0 1-.274-.44v-4.84l9.067 3.376Zm10.716-8.896v13.387a.918.918 0 0 1-.924.912.918.918 0 0 1-.925-.912V6.076l-1.226.282v3.358L12 13.191 2.724 9.716V6.248L.317 5.483a.489.489 0 0 1 0-.915l11.5-4.533a.497.497 0 0 1 .365 0l11.504 4.534a.49.49 0 0 1 0 .914l-1.18.218Z"
        transform="translate(8 12)"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'DistributionEducation',
  props: ['color'],
})
</script>

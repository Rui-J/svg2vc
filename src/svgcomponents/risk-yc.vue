<template>
  <svg viewBox="0 0 32 32">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#2BF0AE" />
        <stop offset="100%" stop-color="#57BEF1" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="evenodd">
      <circle
        cx="16"
        cy="16"
        r="16"
        fill-rule="nonzero"
        :fill="color || 'currentColor'"
      />
      <path
        fill-rule="nonzero"
        d="M7 12h18v6H7zM7 10h18v1H7zM7 18h2v5H7zM15 18h2v5h-2zM22 18h2v5h-2z"
        :fill="color || 'currentColor'"
      />
      <circle
        cx="16"
        cy="16"
        r="16"
        fill-rule="nonzero"
        :fill="color || 'currentColor'"
      />
      <path
        fill-rule="nonzero"
        d="M24.098 13.874H19.73c-.306 0-.545 2.813-3.731 2.813s-3.434-2.813-3.745-2.813H7.902a.901.901 0 0 0-.902.903V24h18v-9.223a.901.901 0 0 0-.902-.903Zm-.224 9H8.126v-4.5h15.75v4.5h-.002ZM10.422 20.73a.562.562 0 1 0 0-1.124.562.562 0 0 0 0 1.124Zm1.581 1.101a.562.562 0 1 0 1.124 0 .562.562 0 0 0-1.124 0Zm3.201-1.429a.562.562 0 1 0 0-1.123.562.562 0 0 0 0 1.123Zm1.874 1.687a.562.562 0 1 0 0-1.123.562.562 0 0 0 0 1.123Zm2.672-1.921a.562.562 0 1 0 0-1.124.562.562 0 0 0 0 1.124Zm2.12 1.99a.562.562 0 1 0 0-1.123.562.562 0 0 0 0 1.124Zm-2.062-1.17a.281.281 0 1 0 0 .564.281.281 0 1 0 0-.564Zm1.97-1.254a.281.281 0 1 0 0-.564.281.281 0 1 0 0 .564Zm-3.857.434a.281.281 0 1 0 0-.564.281.281 0 1 0 0 .564Zm-2.541.948a.281.281 0 1 0 0 .564.281.281 0 1 0 0-.564Zm-1.629-1.382a.281.281 0 1 0 0-.564.281.281 0 1 0 0 .564Zm-1.607 1.113a.281.281 0 1 0 0-.564.281.281 0 1 0 0 .564ZM9.72 22.24a.281.281 0 1 0 0-.564.281.281 0 1 0 0 .564Z"
        :fill="color || 'currentColor'"
      />
      <ellipse
        cx="16"
        cy="13.5"
        rx="3"
        ry="2.5"
        :fill="color || 'currentColor'"
      />
      <circle
        cx="16"
        cy="16"
        r="16"
        fill-rule="nonzero"
        :fill="color || 'currentColor'"
      />
      <path
        fill-rule="nonzero"
        d="M24.986 16.194v1.856a.964.964 0 0 1-.016.17.807.807 0 0 1 .016.171v3.08a.857.857 0 0 1-1.712 0v-2.565H8.728v2.567a.857.857 0 0 1-1.712 0V10.862a.857.857 0 0 1 1.712 0v5.332h3.764v-2.567c0-.473.384-.856.856-.856H24.13c.472 0 .856.383.856.856v2.567Zm-14.29-.512a1.454 1.454 0 1 1 0-2.908 1.454 1.454 0 0 1 0 2.908Z"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskYc',
  props: ['color'],
})
</script>

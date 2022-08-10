<template>
  <svg style="position: absolute; width: 0; height: 0">
    <defs>
      <linearGradient id="arrow-right-2-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#0EE6F0" />
        <stop offset="100%" stop-color="#0A48AB" />
      </linearGradient>
      <linearGradient id="education-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#7728BE" />
        <stop offset="100%" stop-color="#5C0D73" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="education-b"
        x1="0%"
        x2="79.882%"
        y1="62.41%"
        y2="42.868%"
      >
        <stop offset="0%" stop-color="#AE29FF" />
        <stop offset="100%" stop-color="#551CFD" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="education-c"
        x1="0%"
        x2="79.882%"
        y1="62.492%"
        y2="42.822%"
      >
        <stop offset="0%" stop-color="#AE29FF" />
        <stop offset="100%" stop-color="#551CFD" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="education-d"
        x1="39.929%"
        x2="54.843%"
        y1="0%"
        y2="84.541%"
      >
        <stop offset="0%" stop-color="#9026E4" />
        <stop offset="100%" stop-color="#6F1CFD" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="education-e"
        x1="39.247%"
        x2="55.171%"
        y1="0%"
        y2="84.541%"
      >
        <stop offset="0%" stop-color="#9026E4" />
        <stop offset="100%" stop-color="#6F1CFD" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="education-h"
        x1="7.344%"
        x2="79.101%"
        y1="54.665%"
        y2="59.868%"
      >
        <stop offset="0%" stop-color="#8371FF" />
        <stop offset="100%" stop-color="#BDA5FF" />
      </linearGradient>
      <linearGradient id="education-i" x1="100%" x2="0%" y1="0%" y2="0%">
        <stop offset="0%" stop-color="#BD41F8" stop-opacity="0" />
        <stop offset="52.218%" stop-color="#BD41F8" />
        <stop offset="100%" stop-color="#BD41F8" stop-opacity="0" />
      </linearGradient>
      <filter
        id="education-g"
        width="253.6%"
        height="253.6%"
        x="-76.8%"
        y="-76.8%"
        filterUnits="objectBoundingBox"
      >
        <feGaussianBlur
          in="SourceAlpha"
          result="shadowBlurInner1"
          stdDeviation="20"
        />
        <feOffset
          dx="1"
          dy="3"
          in="shadowBlurInner1"
          result="shadowOffsetInner1"
        />
        <feComposite
          in="shadowOffsetInner1"
          in2="SourceAlpha"
          k2="-1"
          k3="1"
          operator="arithmetic"
          result="shadowInnerInner1"
        />
        <feColorMatrix
          in="shadowInnerInner1"
          values="0 0 0 0 0.569685101 0 0 0 0 0.266630145 0 0 0 0 1 0 0 0 1 0"
        />
      </filter>
      <circle id="education-f" cx="28" cy="29" r="14" />
      <linearGradient id="professional-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#1EAB91" />
        <stop offset="100%" stop-color="#0D7350" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="professional-b"
        x1="6.987%"
        x2="70.683%"
        y1="37.59%"
        y2="58.573%"
      >
        <stop offset="0%" stop-color="#58FFD0" />
        <stop offset="100%" stop-color="#1CFD99" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="professional-c"
        x1="6.987%"
        x2="70.683%"
        y1="37.508%"
        y2="58.629%"
      >
        <stop offset="0%" stop-color="#58FFD0" />
        <stop offset="100%" stop-color="#1CFD99" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="professional-d"
        x1="39.929%"
        x2="54.843%"
        y1="0%"
        y2="84.541%"
      >
        <stop offset="0%" stop-color="#58FFD0" />
        <stop offset="100%" stop-color="#1CFD99" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="professional-e"
        x1="39.247%"
        x2="55.171%"
        y1="0%"
        y2="84.541%"
      >
        <stop offset="0%" stop-color="#58FFD0" />
        <stop offset="100%" stop-color="#1CFD99" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="professional-h"
        x1="16.723%"
        x2="72.703%"
        y1="56.717%"
        y2="64.21%"
      >
        <stop offset="0%" stop-color="#5FFDF2" />
        <stop offset="100%" stop-color="#8CFAEC" />
      </linearGradient>
      <linearGradient id="professional-i" x1="100%" x2="0%" y1="0%" y2="0%">
        <stop offset="0%" stop-color="#0EEB97" stop-opacity="0" />
        <stop offset="50.823%" stop-color="#0EEB97" />
        <stop offset="100%" stop-color="#0EEB97" stop-opacity="0" />
      </linearGradient>
      <filter
        id="professional-g"
        width="253.6%"
        height="253.6%"
        x="-76.8%"
        y="-76.8%"
        filterUnits="objectBoundingBox"
      >
        <feGaussianBlur
          in="SourceAlpha"
          result="shadowBlurInner1"
          stdDeviation="20"
        />
        <feOffset
          dx="1"
          dy="3"
          in="shadowBlurInner1"
          result="shadowOffsetInner1"
        />
        <feComposite
          in="shadowOffsetInner1"
          in2="SourceAlpha"
          k2="-1"
          k3="1"
          operator="arithmetic"
          result="shadowInnerInner1"
        />
        <feColorMatrix
          in="shadowInnerInner1"
          values="0 0 0 0 0.345098039 0 0 0 0 1 0 0 0 0 0.81491658 0 0 0 1 0"
        />
      </filter>
      <circle id="professional-f" cx="28" cy="29" r="14" />
      <linearGradient id="energy-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#1E4FAB" />
        <stop offset="100%" stop-color="#0D2773" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="energy-b"
        x1="0%"
        x2="79.882%"
        y1="62.41%"
        y2="42.868%"
      >
        <stop offset="0%" stop-color="#1CD8FD" />
        <stop offset="100%" stop-color="#1CD8FD" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="energy-c"
        x1="0%"
        x2="79.882%"
        y1="62.492%"
        y2="42.822%"
      >
        <stop offset="0%" stop-color="#1CD8FD" />
        <stop offset="100%" stop-color="#1CD8FD" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="energy-d"
        x1="39.929%"
        x2="54.843%"
        y1="0%"
        y2="84.541%"
      >
        <stop offset="0%" stop-color="#1CD8FD" />
        <stop offset="100%" stop-color="#1CD8FD" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="energy-e"
        x1="39.247%"
        x2="55.171%"
        y1="0%"
        y2="84.541%"
      >
        <stop offset="0%" stop-color="#1CD8FD" />
        <stop offset="100%" stop-color="#1CD8FD" stop-opacity="0" />
      </linearGradient>
      <linearGradient
        id="energy-h"
        x1="7.344%"
        x2="79.101%"
        y1="54.402%"
        y2="59.312%"
      >
        <stop offset="0%" stop-color="#5FB6FD" />
        <stop offset="100%" stop-color="#8CF3FA" />
      </linearGradient>
      <linearGradient id="energy-i" x1="100%" x2="0%" y1="0%" y2="0%">
        <stop offset="0%" stop-color="#0EDBEB" stop-opacity="0" />
        <stop offset="50.823%" stop-color="#0EDBEB" />
        <stop offset="100%" stop-color="#0EDBEB" stop-opacity="0" />
      </linearGradient>
      <filter
        id="energy-g"
        width="253.6%"
        height="253.6%"
        x="-76.8%"
        y="-76.8%"
        filterUnits="objectBoundingBox"
      >
        <feGaussianBlur
          in="SourceAlpha"
          result="shadowBlurInner1"
          stdDeviation="20"
        />
        <feOffset
          dx="1"
          dy="3"
          in="shadowBlurInner1"
          result="shadowOffsetInner1"
        />
        <feComposite
          in="shadowOffsetInner1"
          in2="SourceAlpha"
          k2="-1"
          k3="1"
          operator="arithmetic"
          result="shadowInnerInner1"
        />
        <feColorMatrix
          in="shadowInnerInner1"
          values="0 0 0 0 0.345098039 0 0 0 0 0.870588235 0 0 0 0 1 0 0 0 1 0"
        />
      </filter>
      <circle id="energy-f" cx="28" cy="29" r="14" />
      <linearGradient
        id="distribution-education-a"
        x1="7.093%"
        x2="100%"
        y1="50%"
        y2="50%"
      >
        <stop offset="0%" stop-color="#041458" />
        <stop offset="100%" stop-color="#14329C" />
      </linearGradient>
      <linearGradient
        id="distribution-education-b"
        x1="32.699%"
        x2="67.301%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#14329C" />
        <stop offset="100%" stop-color="#041458" />
      </linearGradient>
      <linearGradient
        id="distribution-education-c"
        x1="32.699%"
        x2="67.301%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#041458" />
        <stop offset="100%" stop-color="#14329C" />
      </linearGradient>
      <linearGradient
        id="distribution-education-d"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#1075C3" />
        <stop offset="100%" stop-color="#98FFFF" />
      </linearGradient>
      <linearGradient
        id="distribution-seniority-a"
        x1="7.093%"
        x2="100%"
        y1="50%"
        y2="50%"
      >
        <stop offset="0%" stop-color="#041458" />
        <stop offset="100%" stop-color="#14329C" />
      </linearGradient>
      <linearGradient
        id="distribution-seniority-b"
        x1="32.699%"
        x2="67.301%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#14329C" />
        <stop offset="100%" stop-color="#041458" />
      </linearGradient>
      <linearGradient
        id="distribution-seniority-c"
        x1="32.699%"
        x2="67.301%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#041458" />
        <stop offset="100%" stop-color="#14329C" />
      </linearGradient>
      <linearGradient
        id="distribution-seniority-d"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#1075C3" />
        <stop offset="100%" stop-color="#98FFFF" />
      </linearGradient>
      <linearGradient
        id="leave-maternity-a"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#1075C3" />
        <stop offset="100%" stop-color="#98FFFF" />
      </linearGradient>
      <linearGradient id="leave-annual-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#1075C3" />
        <stop offset="100%" stop-color="#98FFFF" />
      </linearGradient>
      <linearGradient id="leave-personal-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#1075C3" />
        <stop offset="100%" stop-color="#98FFFF" />
      </linearGradient>
      <linearGradient id="leave-marriage-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#1075C3" />
        <stop offset="100%" stop-color="#98FFFF" />
      </linearGradient>
      <linearGradient id="leave-sick-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#1075C3" />
        <stop offset="100%" stop-color="#98FFFF" />
      </linearGradient>
    </defs>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'IconDefs',
})
</script>

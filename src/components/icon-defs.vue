<template>
  <svg style="position: absolute; width: 0; height: 0">
    <defs>
      <linearGradient
        id="add-sea-c"
        x1="6.045%"
        x2="94.371%"
        y1="-3.284%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#0662E0" />
        <stop offset="100%" stop-color="#0561E0" />
      </linearGradient>
      <linearGradient
        id="add-sea-d"
        x1="1.911%"
        x2="102.68%"
        y1="0%"
        y2="103.957%"
      >
        <stop offset="0%" stop-color="#74AFFE" />
        <stop offset="100%" stop-color="#015FDE" />
      </linearGradient>
      <filter
        id="add-sea-b"
        width="173.3%"
        height="173.3%"
        x="-36.7%"
        y="-30%"
        filterUnits="objectBoundingBox"
      >
        <feMorphology
          in="SourceAlpha"
          operator="dilate"
          radius="1"
          result="shadowSpreadOuter1"
        />
        <feOffset dy="2" in="shadowSpreadOuter1" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="3"
        />
        <feComposite
          in="shadowBlurOuter1"
          in2="SourceAlpha"
          operator="out"
          result="shadowBlurOuter1"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0.0543489746 0 0 0 0 0.349513961 0 0 0 0 0.754921291 0 0 0 1 0"
        />
      </filter>
      <circle id="add-sea-a" cx="15" cy="15" r="15" />
      <filter
        id="clear-sea-b"
        width="133.3%"
        height="133.3%"
        x="-16.7%"
        y="-11.9%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0 0 0 0 0 0.51372549 0 0 0 0 0.917647059 0 0 0 0.533368731 0"
        />
      </filter>
      <filter
        id="clear-sea-d"
        width="123.8%"
        height="123.8%"
        x="-11.9%"
        y="-7.1%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="-2" in="SourceAlpha" result="shadowOffsetInner1" />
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
          values="0 0 0 0 0.033599265 0 0 0 0 0.312779291 0 0 0 0 0.687375276 0 0 0 1 0"
        />
      </filter>
      <filter
        id="clear-sea-f"
        width="172%"
        height="163%"
        x="-36%"
        y="-22.5%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0 0 0 0 0 0.301474017 0 0 0 0 0.790524248 0 0 0 1 0"
        />
      </filter>
      <path
        id="clear-sea-a"
        d="M0 0h22c11.046 0 20 8.954 20 20v22H24C10.745 42 0 31.255 0 18V0Z"
      />
      <path
        id="clear-sea-e"
        d="M6.03 3.706V0h7.367v3.706h5.525v5.559H.505v-5.56h12.892H6.03Zm9.208 18.53v-5.56h-1.841v5.56h-2.763v-5.56H8.792v5.56H6.03v-5.56H4.188v5.56H0l.505-1.919v-9.2h18.417v9.31l.534 1.808h-4.218Z"
      />
      <linearGradient id="clear-sea-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#79B3FF" />
        <stop offset="100%" stop-color="#005EDE" />
      </linearGradient>
      <linearGradient
        id="collapse-sea-c"
        x1="6.045%"
        x2="94.371%"
        y1="-3.284%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#0662E0" />
        <stop offset="100%" stop-color="#0561E0" />
      </linearGradient>
      <linearGradient id="collapse-sea-d" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#74AFFE" />
        <stop offset="100%" stop-color="#015FDE" />
      </linearGradient>
      <filter
        id="collapse-sea-b"
        width="173.3%"
        height="173.3%"
        x="-36.7%"
        y="-30%"
        filterUnits="objectBoundingBox"
      >
        <feMorphology
          in="SourceAlpha"
          operator="dilate"
          radius="1"
          result="shadowSpreadOuter1"
        />
        <feOffset dy="2" in="shadowSpreadOuter1" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="3"
        />
        <feComposite
          in="shadowBlurOuter1"
          in2="SourceAlpha"
          operator="out"
          result="shadowBlurOuter1"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0.0543489746 0 0 0 0 0.349513961 0 0 0 0 0.754921291 0 0 0 1 0"
        />
      </filter>
      <circle id="collapse-sea-a" cx="15" cy="15" r="15" />
      <linearGradient
        id="delete-sea-c"
        x1="6.045%"
        x2="94.371%"
        y1="-3.284%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#0662E0" />
        <stop offset="100%" stop-color="#0561E0" />
      </linearGradient>
      <linearGradient id="delete-sea-d" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#74AFFE" />
        <stop offset="100%" stop-color="#015FDE" />
      </linearGradient>
      <filter
        id="delete-sea-b"
        width="173.3%"
        height="173.3%"
        x="-36.7%"
        y="-30%"
        filterUnits="objectBoundingBox"
      >
        <feMorphology
          in="SourceAlpha"
          operator="dilate"
          radius="1"
          result="shadowSpreadOuter1"
        />
        <feOffset dy="2" in="shadowSpreadOuter1" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="3"
        />
        <feComposite
          in="shadowBlurOuter1"
          in2="SourceAlpha"
          operator="out"
          result="shadowBlurOuter1"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0.0543489746 0 0 0 0 0.349513961 0 0 0 0 0.754921291 0 0 0 1 0"
        />
      </filter>
      <circle id="delete-sea-a" cx="15" cy="15" r="15" />
      <filter
        id="history-sea-b"
        width="164.3%"
        height="164.3%"
        x="-32.1%"
        y="-21.4%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="3" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2.5"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0.0012235542 0 0 0 0 0.33611232 0 0 0 0 0.792131065 0 0 0 1 0"
        />
      </filter>
      <path
        id="history-sea-a"
        d="M1862 99c7.732 0 14 6.268 14 14s-6.268 14-14 14-14-6.268-14-14 6.268-14 14-14Zm-.438 6.57a1 1 0 0 0-1 1v7.672a1 1 0 0 0 .278.691l4.375 4.579a1 1 0 0 0 1.445-1.382l-4.098-4.288v-7.271a1 1 0 0 0-1-1Z"
      />
      <filter
        id="more-sea-b"
        width="164.3%"
        height="164.3%"
        x="-32.1%"
        y="-21.4%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="3" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2.5"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0.0012235542 0 0 0 0 0.33611232 0 0 0 0 0.792131065 0 0 0 1 0"
        />
      </filter>
      <path
        id="more-sea-a"
        d="M476 99c7.732 0 14 6.268 14 14s-6.268 14-14 14-14-6.268-14-14 6.268-14 14-14Zm-7.299 11.658a2.625 2.625 0 1 0 0 5.25 2.625 2.625 0 0 0 0-5.25Zm7.631-.03a2.625 2.625 0 1 0 0 5.25 2.625 2.625 0 0 0 0-5.25Zm7.55-.031a2.625 2.625 0 1 0 0 5.25 2.625 2.625 0 0 0 0-5.25Z"
      />
      <linearGradient id="risk-adl-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#F02B8F" />
        <stop offset="100%" stop-color="#F1AB57" />
      </linearGradient>
      <linearGradient
        id="risk-aspiration-a"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#2BF0AE" />
        <stop offset="100%" stop-color="#57BEF1" />
      </linearGradient>
      <linearGradient id="risk-burns-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#2B47F0" />
        <stop offset="100%" stop-color="#57BEF1" />
      </linearGradient>
      <linearGradient
        id="risk-conduit-a"
        x1="50%"
        x2="50%"
        y1=".128%"
        y2="100%"
      >
        <stop offset=".043%" stop-color="#432BF0" />
        <stop offset="100%" stop-color="#8B57F1" />
      </linearGradient>
      <linearGradient id="risk-conduit-b" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#563BF1" />
        <stop offset="100%" stop-color="#6F46F1" />
      </linearGradient>
      <linearGradient id="risk-critical-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#F02B8F" />
        <stop offset="100%" stop-color="#F1AB57" />
      </linearGradient>
      <linearGradient id="risk-dvt-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#2B47F0" />
        <stop offset="100%" stop-color="#57BEF1" />
      </linearGradient>
      <linearGradient id="risk-fall-a" x1="50%" x2="50%" y1="0%" y2="99.679%">
        <stop offset="0%" stop-color="#F0A02B" />
        <stop offset="100%" stop-color="#F1D157" />
      </linearGradient>
      <linearGradient id="risk-lost-a" x1="50%" x2="50%" y1=".128%" y2="100%">
        <stop offset=".043%" stop-color="#432BF0" />
        <stop offset="100%" stop-color="#8B57F1" />
      </linearGradient>
      <linearGradient id="risk-pain-a" x1="50%" x2="50%" y1="0%" y2="99.679%">
        <stop offset="0%" stop-color="#F0A02B" />
        <stop offset="100%" stop-color="#F1D157" />
      </linearGradient>
      <linearGradient id="risk-suicide-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#F02B8F" />
        <stop offset="100%" stop-color="#F1AB57" />
      </linearGradient>
      <linearGradient id="risk-yc-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#2BF0AE" />
        <stop offset="100%" stop-color="#57BEF1" />
      </linearGradient>
      <linearGradient
        id="table-doc-status-a"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#5286F7" />
        <stop offset="100%" stop-color="#5150E0" />
      </linearGradient>
      <filter
        id="unfold-sea-b"
        width="133.3%"
        height="133.3%"
        x="-16.7%"
        y="-11.9%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0 0 0 0 0 0.51372549 0 0 0 0 0.917647059 0 0 0 0.533368731 0"
        />
      </filter>
      <filter
        id="unfold-sea-d"
        width="123.8%"
        height="123.8%"
        x="-11.9%"
        y="-7.1%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="-2" in="SourceAlpha" result="shadowOffsetInner1" />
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
          values="0 0 0 0 0.033599265 0 0 0 0 0.312779291 0 0 0 0 0.687375276 0 0 0 1 0"
        />
      </filter>
      <filter
        id="unfold-sea-f"
        width="193.3%"
        height="164.5%"
        x="-46.7%"
        y="-23%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0 0 0 0 0 0.301474017 0 0 0 0 0.790524248 0 0 0 1 0"
        />
      </filter>
      <path
        id="unfold-sea-a"
        d="M0 0h22c11.046 0 20 8.954 20 20v22H20C8.954 42 0 33.046 0 22V0Z"
      />
      <path
        id="unfold-sea-e"
        d="M28.152 25.341a1.5 1.5 0 0 1-.192 2.113l-5.36 4.467a2.5 2.5 0 0 1-3.2 0l-5.36-4.467a1.5 1.5 0 0 1 1.92-2.305l5.04 4.2 5.04-4.2a1.5 1.5 0 0 1 2.112.192ZM19.4 11.381a2.5 2.5 0 0 1 3.2 0l5.36 4.467a1.5 1.5 0 0 1-1.92 2.304l-5.04-4.2-5.04 4.2a1.5 1.5 0 0 1-1.92-2.304Z"
      />
      <linearGradient id="unfold-sea-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#79B3FF" />
        <stop offset="100%" stop-color="#005EDE" />
      </linearGradient>
      <filter
        id="turn-sea-b"
        width="133.3%"
        height="133.3%"
        x="-16.7%"
        y="-11.9%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0 0 0 0 0 0.51372549 0 0 0 0 0.917647059 0 0 0 0.533368731 0"
        />
      </filter>
      <filter
        id="turn-sea-d"
        width="123.8%"
        height="123.8%"
        x="-11.9%"
        y="-7.1%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="-2" in="SourceAlpha" result="shadowOffsetInner1" />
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
          values="0 0 0 0 0.033599265 0 0 0 0 0.312779291 0 0 0 0 0.687375276 0 0 0 1 0"
        />
      </filter>
      <filter id="turn-sea-e" color-interpolation-filters="auto">
        <feColorMatrix
          in="SourceGraphic"
          values="0 0 0 0 1.000000 0 0 0 0 1.000000 0 0 0 0 1.000000 0 0 0 1.000000 0"
        />
      </filter>
      <filter
        id="turn-sea-f"
        width="214.3%"
        height="226.3%"
        x="-57.1%"
        y="-63.2%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          result="shadowMatrixOuter1"
          values="0 0 0 0 0 0 0 0 0 0.301474017 0 0 0 0 0.790524248 0 0 0 1 0"
        />
        <feMerge>
          <feMergeNode in="shadowMatrixOuter1" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <linearGradient id="turn-sea-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#79B3FF" />
        <stop offset="100%" stop-color="#005EDE" />
      </linearGradient>
      <path
        id="turn-sea-a"
        d="M0 0h22c11.046 0 20 8.954 20 20v22H20C8.954 42 0 33.046 0 22V0Z"
      />
      <linearGradient
        id="edit-sea-c"
        x1="6.045%"
        x2="94.371%"
        y1="-3.284%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#0662E0" />
        <stop offset="100%" stop-color="#0561E0" />
      </linearGradient>
      <linearGradient
        id="edit-sea-d"
        x1="74.145%"
        x2="0%"
        y1="46.041%"
        y2="55.697%"
      >
        <stop offset="0%" stop-color="#74AFFE" />
        <stop offset="100%" stop-color="#015FDE" />
      </linearGradient>
      <linearGradient id="edit-sea-e" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#74AFFE" />
        <stop offset="100%" stop-color="#015FDE" />
      </linearGradient>
      <filter
        id="edit-sea-b"
        width="173.3%"
        height="173.3%"
        x="-36.7%"
        y="-30%"
        filterUnits="objectBoundingBox"
      >
        <feMorphology
          in="SourceAlpha"
          operator="dilate"
          radius="1"
          result="shadowSpreadOuter1"
        />
        <feOffset dy="2" in="shadowSpreadOuter1" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="3"
        />
        <feComposite
          in="shadowBlurOuter1"
          in2="SourceAlpha"
          operator="out"
          result="shadowBlurOuter1"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0.0543489746 0 0 0 0 0.349513961 0 0 0 0 0.754921291 0 0 0 1 0"
        />
      </filter>
      <circle id="edit-sea-a" cx="15" cy="15" r="15" />
      <filter
        id="fold-sea-b"
        width="133.3%"
        height="133.3%"
        x="-16.7%"
        y="-11.9%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0 0 0 0 0 0.51372549 0 0 0 0 0.917647059 0 0 0 0.533368731 0"
        />
      </filter>
      <filter
        id="fold-sea-d"
        width="123.8%"
        height="123.8%"
        x="-11.9%"
        y="-7.1%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="-2" in="SourceAlpha" result="shadowOffsetInner1" />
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
          values="0 0 0 0 0.033599265 0 0 0 0 0.312779291 0 0 0 0 0.687375276 0 0 0 1 0"
        />
      </filter>
      <filter
        id="fold-sea-f"
        width="193.3%"
        height="164.5%"
        x="-46.7%"
        y="-23%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0 0 0 0 0 0.301474017 0 0 0 0 0.790524248 0 0 0 1 0"
        />
      </filter>
      <path
        id="fold-sea-a"
        d="M0 0h22c11.046 0 20 8.954 20 20v22H20C8.954 42 0 33.046 0 22V0Z"
      />
      <path
        id="fold-sea-e"
        d="M19.4 25.381a2.5 2.5 0 0 1 3.2 0l5.36 4.467a1.5 1.5 0 0 1-1.92 2.304l-5.04-4.2-5.04 4.2a1.5 1.5 0 0 1-1.92-2.304Zm8.752-14.04a1.5 1.5 0 0 1-.192 2.113l-5.36 4.467a2.5 2.5 0 0 1-3.2 0l-5.36-4.467a1.5 1.5 0 0 1 1.92-2.305l5.04 4.2 5.04-4.2a1.5 1.5 0 0 1 2.112.192Z"
      />
      <linearGradient id="fold-sea-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#79B3FF" />
        <stop offset="100%" stop-color="#005EDE" />
      </linearGradient>
      <linearGradient
        id="uncollapse-sea-c"
        x1="6.045%"
        x2="94.371%"
        y1="-3.284%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#0662E0" />
        <stop offset="100%" stop-color="#0561E0" />
      </linearGradient>
      <linearGradient id="uncollapse-sea-d" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#74AFFE" />
        <stop offset="100%" stop-color="#015FDE" />
      </linearGradient>
      <filter
        id="uncollapse-sea-b"
        width="173.3%"
        height="173.3%"
        x="-36.7%"
        y="-30%"
        filterUnits="objectBoundingBox"
      >
        <feMorphology
          in="SourceAlpha"
          operator="dilate"
          radius="1"
          result="shadowSpreadOuter1"
        />
        <feOffset dy="2" in="shadowSpreadOuter1" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="3"
        />
        <feComposite
          in="shadowBlurOuter1"
          in2="SourceAlpha"
          operator="out"
          result="shadowBlurOuter1"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0.0543489746 0 0 0 0 0.349513961 0 0 0 0 0.754921291 0 0 0 1 0"
        />
      </filter>
      <circle id="uncollapse-sea-a" cx="15" cy="15" r="15" />
      <filter
        id="bottom-sea-b"
        width="143.8%"
        height="143.8%"
        x="-21.9%"
        y="-15.6%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0 0 0 0 0 0.51372549 0 0 0 0 0.917647059 0 0 0 0.533368731 0"
        />
      </filter>
      <filter
        id="bottom-sea-d"
        width="131.2%"
        height="131.2%"
        x="-15.6%"
        y="-9.4%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="-2" in="SourceAlpha" result="shadowOffsetInner1" />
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
          values="0 0 0 0 0.033599265 0 0 0 0 0.312779291 0 0 0 0 0.687375276 0 0 0 1 0"
        />
      </filter>
      <linearGradient id="bottom-sea-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#79B3FF" />
        <stop offset="100%" stop-color="#005EDE" />
      </linearGradient>
      <rect id="bottom-sea-a" width="32" height="32" x="0" y="0" rx="16" />
      <filter
        id="top-sea-b"
        width="143.8%"
        height="143.8%"
        x="-21.9%"
        y="-15.6%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0 0 0 0 0 0.51372549 0 0 0 0 0.917647059 0 0 0 0.533368731 0"
        />
      </filter>
      <filter
        id="top-sea-d"
        width="131.2%"
        height="131.2%"
        x="-15.6%"
        y="-9.4%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="-2" in="SourceAlpha" result="shadowOffsetInner1" />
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
          values="0 0 0 0 0.033599265 0 0 0 0 0.312779291 0 0 0 0 0.687375276 0 0 0 1 0"
        />
      </filter>
      <linearGradient id="top-sea-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#79B3FF" />
        <stop offset="100%" stop-color="#005EDE" />
      </linearGradient>
      <rect id="top-sea-a" width="32" height="32" x="0" y="0" rx="16" />
      <linearGradient
        id="bell-sea-c"
        x1="6.045%"
        x2="94.371%"
        y1="-3.284%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#0662E0" />
        <stop offset="100%" stop-color="#0561E0" />
      </linearGradient>
      <linearGradient id="bell-sea-d" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#74AFFE" />
        <stop offset="100%" stop-color="#015FDE" />
      </linearGradient>
      <linearGradient id="bell-sea-e" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#74AFFE" />
        <stop offset="100%" stop-color="#015FDE" />
      </linearGradient>
      <filter
        id="bell-sea-b"
        width="173.3%"
        height="173.3%"
        x="-36.7%"
        y="-30%"
        filterUnits="objectBoundingBox"
      >
        <feMorphology
          in="SourceAlpha"
          operator="dilate"
          radius="1"
          result="shadowSpreadOuter1"
        />
        <feOffset dy="2" in="shadowSpreadOuter1" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="3"
        />
        <feComposite
          in="shadowBlurOuter1"
          in2="SourceAlpha"
          operator="out"
          result="shadowBlurOuter1"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0.0543489746 0 0 0 0 0.349513961 0 0 0 0 0.754921291 0 0 0 1 0"
        />
      </filter>
      <circle id="bell-sea-a" cx="15" cy="15" r="15" />
      <linearGradient
        id="risk-conduit-tcm-a"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#FFEECA" />
        <stop offset="100%" stop-color="#F9C88B" />
      </linearGradient>
      <linearGradient
        id="risk-conduit-tcm-b"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#FFF8C7" />
        <stop offset="100%" stop-color="#F6CE90" />
      </linearGradient>
      <linearGradient
        id="risk-conduit-tcm-c"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#8B7768" />
        <stop offset="100%" stop-color="#5A473D" />
      </linearGradient>
      <linearGradient id="risk-adl-tcm-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#FFEECA" />
        <stop offset="100%" stop-color="#F9C88B" />
      </linearGradient>
      <linearGradient id="risk-adl-tcm-b" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#FFF8C7" />
        <stop offset="100%" stop-color="#F6CE90" />
      </linearGradient>
      <linearGradient id="risk-adl-tcm-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#8B7768" />
        <stop offset="100%" stop-color="#5A473D" />
      </linearGradient>
      <linearGradient id="risk-dvt-tcm-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#FFEECA" />
        <stop offset="100%" stop-color="#F9C88B" />
      </linearGradient>
      <linearGradient id="risk-dvt-tcm-b" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#FFF8C7" />
        <stop offset="100%" stop-color="#F6CE90" />
      </linearGradient>
      <linearGradient id="risk-dvt-tcm-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#8B7768" />
        <stop offset="100%" stop-color="#5A473D" />
      </linearGradient>
      <linearGradient id="risk-burns-tcm-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#FFEECA" />
        <stop offset="100%" stop-color="#F9C88B" />
      </linearGradient>
      <linearGradient id="risk-burns-tcm-b" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#FFF8C7" />
        <stop offset="100%" stop-color="#F6CE90" />
      </linearGradient>
      <linearGradient id="risk-burns-tcm-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#8B7768" />
        <stop offset="100%" stop-color="#5A473D" />
      </linearGradient>
      <linearGradient
        id="risk-critical-tcm-a"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#FFEECA" />
        <stop offset="100%" stop-color="#F9C88B" />
      </linearGradient>
      <linearGradient
        id="risk-critical-tcm-b"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#FFF8C7" />
        <stop offset="100%" stop-color="#F6CE90" />
      </linearGradient>
      <linearGradient
        id="risk-critical-tcm-c"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#8B7768" />
        <stop offset="100%" stop-color="#5A473D" />
      </linearGradient>
      <linearGradient id="risk-lost-tcm-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#FFEECA" />
        <stop offset="100%" stop-color="#F9C88B" />
      </linearGradient>
      <linearGradient id="risk-lost-tcm-b" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#8B7768" />
        <stop offset="100%" stop-color="#5A473D" />
      </linearGradient>
      <linearGradient id="risk-lost-tcm-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#FFF8C7" />
        <stop offset="100%" stop-color="#F6CE90" />
      </linearGradient>
      <linearGradient
        id="risk-aspiration-tcm-a"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#FFEECA" />
        <stop offset="100%" stop-color="#F9C88B" />
      </linearGradient>
      <linearGradient
        id="risk-aspiration-tcm-b"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#FFF8C7" />
        <stop offset="100%" stop-color="#F6CE90" />
      </linearGradient>
      <linearGradient
        id="risk-aspiration-tcm-c"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#8B7768" />
        <stop offset="100%" stop-color="#5A473D" />
      </linearGradient>
      <linearGradient id="risk-fall-tcm-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#FFEECA" />
        <stop offset="100%" stop-color="#F9C88B" />
      </linearGradient>
      <linearGradient id="risk-fall-tcm-b" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#FFF8C7" />
        <stop offset="100%" stop-color="#F6CE90" />
      </linearGradient>
      <linearGradient id="risk-fall-tcm-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#8B7768" />
        <stop offset="100%" stop-color="#5A473D" />
      </linearGradient>
      <linearGradient id="risk-yc-tcm-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#FFEECA" />
        <stop offset="100%" stop-color="#F9C88B" />
      </linearGradient>
      <linearGradient id="risk-yc-tcm-b" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#FFF8C7" />
        <stop offset="100%" stop-color="#F6CE90" />
      </linearGradient>
      <linearGradient id="risk-yc-tcm-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#8B7768" />
        <stop offset="100%" stop-color="#5A473D" />
      </linearGradient>
      <linearGradient
        id="risk-suicide-tcm-a"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#FFEECA" />
        <stop offset="100%" stop-color="#F9C88B" />
      </linearGradient>
      <linearGradient
        id="risk-suicide-tcm-b"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#FFF8C7" />
        <stop offset="100%" stop-color="#F6CE90" />
      </linearGradient>
      <linearGradient
        id="risk-suicide-tcm-c"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#8B7768" />
        <stop offset="100%" stop-color="#5A473D" />
      </linearGradient>
      <linearGradient id="risk-pain-tcm-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#FFEECA" />
        <stop offset="100%" stop-color="#F9C88B" />
      </linearGradient>
      <linearGradient id="risk-pain-tcm-b" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#FFF8C7" />
        <stop offset="100%" stop-color="#F6CE90" />
      </linearGradient>
      <linearGradient id="risk-pain-tcm-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#8B7768" />
        <stop offset="100%" stop-color="#5A473D" />
      </linearGradient>
      <linearGradient
        id="table-doc-status-tcm-a"
        x1="50%"
        x2="50%"
        y1="7.952%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#FFDA61" />
        <stop offset="100%" stop-color="#FF9B2B" />
      </linearGradient>
      <linearGradient
        id="table-doc-status-tcm-b"
        x1="50%"
        x2="50%"
        y1="7.952%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#FFDA61" />
        <stop offset="100%" stop-color="#FF9B2B" />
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

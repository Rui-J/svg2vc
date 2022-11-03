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
      <linearGradient
        id="message-call-alert-a"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="96.224%"
      >
        <stop offset="0%" stop-color="#31FFA6" />
        <stop offset="100%" stop-color="#00C950" />
      </linearGradient>
      <linearGradient
        id="message-signs-alert-a"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="2.766%" stop-color="#FF7A75" />
        <stop offset="100%" stop-color="#F75812" />
      </linearGradient>
      <linearGradient
        id="message-default-alert-a"
        x1="50%"
        x2="50%"
        y1="2.766%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#FFD079" />
        <stop offset="100%" stop-color="#FF8751" />
      </linearGradient>
      <linearGradient
        id="message-default-a"
        x1="50%"
        x2="50%"
        y1="2.061%"
        y2="99.181%"
      >
        <stop offset="0%" stop-color="#F87F41" />
        <stop offset="100%" stop-color="#D72D2D" />
      </linearGradient>
      <path
        id="message-default-alert-tcm-a"
        d="M57 .611c4.231 2.879 9.61 5.379 16.14 7.5 6.527 2.121 12.708 3.377 18.54 3.768 3.279 7.672 6.515 13.706 9.708 18.1 3.193 4.395 7.1 8.195 11.724 11.4-2.657 8.332-3.986 14.576-3.986 18.732 0 4.156 1.33 10.067 3.986 17.732a115.767 115.767 0 0 0-11.724 13.768 123.658 123.658 0 0 0-9.709 15.732c-6.686.002-12.866.925-18.54 2.768-5.674 1.844-11.053 4.677-16.139 8.5-5.703-3.837-11.37-6.67-17-8.5-5.63-1.83-11.523-2.752-17.68-2.768-2.873-4.752-6.151-9.663-9.834-14.732A250.705 250.705 0 0 0 .888 77.843c2.191-6.077 3.287-12.155 3.287-18.232S3.08 47.456.888 41.38a88.582 88.582 0 0 0 12.73-14.042c3.692-5.082 6.593-10.235 8.703-15.458 5.943-.613 11.836-1.87 17.679-3.768 5.843-1.898 11.51-4.398 17-7.5Z"
      />
      <path
        id="message-default-alert-tcm-e"
        d="M49.38.5c3.693 2.513 8.39 4.695 14.088 6.547 5.698 1.851 11.093 2.948 16.183 3.289 2.863 6.697 5.687 11.963 8.474 15.799 2.787 3.836 6.199 7.153 10.235 9.95-2.32 7.274-3.48 12.724-3.48 16.351 0 3.628 1.16 8.787 3.48 15.478a101.051 101.051 0 0 0-10.235 12.018c-3.14 4.323-5.965 8.9-8.474 13.732-5.836.002-11.23.807-16.183 2.417-4.953 1.609-9.649 4.082-14.088 7.419-4.978-3.35-9.924-5.823-14.839-7.42-4.914-1.596-10.058-2.402-15.432-2.416-2.508-4.148-5.37-8.434-8.584-12.859A218.836 218.836 0 0 0 .4 67.915C2.314 62.61 3.27 57.304 3.27 52S2.313 41.39.4 36.086a77.321 77.321 0 0 0 11.111-12.257c3.223-4.437 5.756-8.934 7.597-13.493a74.62 74.62 0 0 0 15.432-3.29A81.02 81.02 0 0 0 49.381.5Z"
      />
      <path
        id="message-default-alert-tcm-h"
        d="M18.983 0a3 3 0 0 1 3 3v1.255c7.403 1.397 13 7.863 13 15.627v17.893h.012a1.988 1.988 0 1 1 0 3.976H2.972a1.988 1.988 0 0 1 0-3.976h.011V19.882c0-7.765 5.597-14.23 13-15.627V3a3 3 0 0 1 3-3Zm6.924 16.615a2.77 2.77 0 0 0-2.77 2.77v7.384a2.77 2.77 0 0 0 5.539 0v-7.384a2.77 2.77 0 0 0-2.77-2.77Zm-6.924 35.077c-4.418 0-8-3.56-8-7.952h16c0 4.392-3.581 7.952-8 7.952Z"
      />
      <linearGradient
        id="message-default-alert-tcm-d"
        x1="50%"
        x2="63.222%"
        y1="0%"
        y2="96.963%"
      >
        <stop offset="0%" stop-color="#0E0505" />
        <stop offset="100%" stop-color="#120000" />
      </linearGradient>
      <linearGradient
        id="message-default-alert-tcm-f"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#2C1C14" />
        <stop offset="100%" stop-color="#2D160E" />
      </linearGradient>
      <filter
        id="message-default-alert-tcm-b"
        width="112.5%"
        height="111.9%"
        x="-6.2%"
        y="-4.2%"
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
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0"
        />
      </filter>
      <filter
        id="message-default-alert-tcm-i"
        width="111.1%"
        height="107.7%"
        x="-2.8%"
        y="-1.9%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dx="2" dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feColorMatrix
          in="shadowOffsetOuter1"
          values="0 0 0 0 0.31372549 0 0 0 0 0.231372549 0 0 0 0 0.188235294 0 0 0 1 0"
        />
      </filter>
      <path
        id="message-signs-alert-tcm-a"
        d="M57 .611c4.231 2.879 9.61 5.379 16.14 7.5 6.527 2.121 12.708 3.377 18.54 3.768 3.279 7.672 6.515 13.706 9.708 18.1 3.193 4.395 7.1 8.195 11.724 11.4-2.657 8.332-3.986 14.576-3.986 18.732 0 4.156 1.33 10.067 3.986 17.732a115.767 115.767 0 0 0-11.724 13.768 123.658 123.658 0 0 0-9.709 15.732c-6.686.002-12.866.925-18.54 2.768-5.674 1.844-11.053 4.677-16.139 8.5-5.703-3.837-11.37-6.67-17-8.5-5.63-1.83-11.523-2.752-17.68-2.768-2.873-4.752-6.151-9.663-9.834-14.732A250.705 250.705 0 0 0 .888 77.843c2.191-6.077 3.287-12.155 3.287-18.232S3.08 47.456.888 41.38a88.582 88.582 0 0 0 12.73-14.042c3.692-5.082 6.593-10.235 8.703-15.458 5.943-.613 11.836-1.87 17.679-3.768 5.843-1.898 11.51-4.398 17-7.5Z"
      />
      <path
        id="message-signs-alert-tcm-e"
        d="M49.38.5c3.693 2.513 8.39 4.695 14.088 6.547 5.698 1.851 11.093 2.948 16.183 3.289 2.863 6.697 5.687 11.963 8.474 15.799 2.787 3.836 6.199 7.153 10.235 9.95-2.32 7.274-3.48 12.724-3.48 16.351 0 3.628 1.16 8.787 3.48 15.478a101.051 101.051 0 0 0-10.235 12.018c-3.14 4.323-5.965 8.9-8.474 13.732-5.836.002-11.23.807-16.183 2.417-4.953 1.609-9.649 4.082-14.088 7.419-4.978-3.35-9.924-5.823-14.839-7.42-4.914-1.596-10.058-2.402-15.432-2.416-2.508-4.148-5.37-8.434-8.584-12.859A218.836 218.836 0 0 0 .4 67.915C2.314 62.61 3.27 57.304 3.27 52S2.313 41.39.4 36.086a77.321 77.321 0 0 0 11.111-12.257c3.223-4.437 5.756-8.934 7.597-13.493a74.62 74.62 0 0 0 15.432-3.29A81.02 81.02 0 0 0 49.381.5Z"
      />
      <path
        id="message-signs-alert-tcm-h"
        d="M63.213 44.055c-.354 1.781-.83 3.55-1.183 5.44-.598 2.014-1.183 4.502-1.781 7.454a263.13 263.13 0 0 0-2.014 11.25h-2.72c-.708-4.503-1.415-8.176-2.013-11.25a183.728 183.728 0 0 0-1.66-7.576c-.476-2.136-.952-4.026-1.305-5.563-.354-1.537-.476-2.842-.476-3.795-.123-1.89.598-3.427 2.012-4.624 1.415-1.306 2.966-1.891 4.856-1.891 1.89 0 3.55.598 4.856 1.89 1.306 1.306 2.013 2.843 2.013 4.625 0 .966-.23 2.258-.585 4.04m-1.66 39.554C60.25 84.915 58.59 85.5 56.82 85.5c-1.768 0-3.427-.599-4.733-1.89-1.306-1.307-2.013-2.844-2.013-4.625 0-1.66.707-3.32 2.013-4.625 1.306-1.306 2.965-2.013 4.733-2.013 1.891 0 3.429.707 4.734 2.013 1.305 1.306 2.013 2.843 2.013 4.625 0 1.781-.708 3.318-2.013 4.624"
      />
      <linearGradient
        id="message-signs-alert-tcm-d"
        x1="50%"
        x2="63.222%"
        y1="0%"
        y2="96.963%"
      >
        <stop offset="0%" stop-color="#0E0505" />
        <stop offset="100%" stop-color="#120000" />
      </linearGradient>
      <linearGradient
        id="message-signs-alert-tcm-f"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#2C1C14" />
        <stop offset="100%" stop-color="#2D160E" />
      </linearGradient>
      <filter
        id="message-signs-alert-tcm-b"
        width="112.5%"
        height="111.9%"
        x="-6.2%"
        y="-4.2%"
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
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0"
        />
      </filter>
      <filter
        id="message-signs-alert-tcm-i"
        width="129.1%"
        height="107.7%"
        x="-7.3%"
        y="-1.9%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dx="2" dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feColorMatrix
          in="shadowOffsetOuter1"
          values="0 0 0 0 0.31372549 0 0 0 0 0.231372549 0 0 0 0 0.188235294 0 0 0 1 0"
        />
      </filter>
      <path
        id="message-call-alert-tcm-a"
        d="M57 .611c4.231 2.879 9.61 5.379 16.14 7.5 6.527 2.121 12.708 3.377 18.54 3.768 3.279 7.672 6.515 13.706 9.708 18.1 3.193 4.395 7.1 8.195 11.724 11.4-2.657 8.332-3.986 14.576-3.986 18.732 0 4.156 1.33 10.067 3.986 17.732a115.767 115.767 0 0 0-11.724 13.768 123.658 123.658 0 0 0-9.709 15.732c-6.686.002-12.866.925-18.54 2.768-5.674 1.844-11.053 4.677-16.139 8.5-5.703-3.837-11.37-6.67-17-8.5-5.63-1.83-11.523-2.752-17.68-2.768-2.873-4.752-6.151-9.663-9.834-14.732A250.705 250.705 0 0 0 .888 77.843c2.191-6.077 3.287-12.155 3.287-18.232S3.08 47.456.888 41.38a88.582 88.582 0 0 0 12.73-14.042c3.692-5.082 6.593-10.235 8.703-15.458 5.943-.613 11.836-1.87 17.679-3.768 5.843-1.898 11.51-4.398 17-7.5Z"
      />
      <path
        id="message-call-alert-tcm-e"
        d="M49.38.5c3.693 2.513 8.39 4.695 14.088 6.547 5.698 1.851 11.093 2.948 16.183 3.289 2.863 6.697 5.687 11.963 8.474 15.799 2.787 3.836 6.199 7.153 10.235 9.95-2.32 7.274-3.48 12.724-3.48 16.351 0 3.628 1.16 8.787 3.48 15.478a101.051 101.051 0 0 0-10.235 12.018c-3.14 4.323-5.965 8.9-8.474 13.732-5.836.002-11.23.807-16.183 2.417-4.953 1.609-9.649 4.082-14.088 7.419-4.978-3.35-9.924-5.823-14.839-7.42-4.914-1.596-10.058-2.402-15.432-2.416-2.508-4.148-5.37-8.434-8.584-12.859A218.836 218.836 0 0 0 .4 67.915C2.314 62.61 3.27 57.304 3.27 52S2.313 41.39.4 36.086a77.321 77.321 0 0 0 11.111-12.257c3.223-4.437 5.756-8.934 7.597-13.493a74.62 74.62 0 0 0 15.432-3.29A81.02 81.02 0 0 0 49.381.5Z"
      />
      <path
        id="message-call-alert-tcm-h"
        d="M10.21.407c5.46 0 9.89 4.475 9.89 9.99v.093c0 4.674-3.157 8.598-7.43 9.725 2 6.613 6.773 11.981 12.924 14.757 1.081-4.373 4.995-7.618 9.657-7.618 5.495 0 9.95 4.5 9.95 10.052 0 .949-.132 1.862-.374 2.73a2.105 2.105 0 0 1-.207.53c-1.202 3.516-4.288 6.144-8.046 6.644a1.803 1.803 0 0 1-.5.087c-.141 0-.288.01-.434.01C16.07 47.407.2 31.431.2 11.658c0-.245.005-.49.01-.735a10.07 10.07 0 0 1 6.116-9.715A9.763 9.763 0 0 1 10.21.407Zm27.472 9.502.127.117 5.772 5.772c.177.178.317.38.418.594a2.107 2.107 0 0 1-.112 2.542l-.121.133-5.646 5.704a2.052 2.052 0 0 1-2.925 0 2.105 2.105 0 0 1-.115-2.829l.115-.125 2.384-2.41h-9.331c-1.082 0-1.964-.818-2.042-1.851l-.006-.149c0-1.052.833-1.914 1.89-1.994l.153-.006h8.968l-2.391-2.391a2.113 2.113 0 0 1-.118-2.862l.118-.128a2.114 2.114 0 0 1 2.862-.117Z"
      />
      <linearGradient
        id="message-call-alert-tcm-d"
        x1="50%"
        x2="63.222%"
        y1="0%"
        y2="96.963%"
      >
        <stop offset="0%" stop-color="#0E0505" />
        <stop offset="100%" stop-color="#120000" />
      </linearGradient>
      <linearGradient
        id="message-call-alert-tcm-f"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#2C1C14" />
        <stop offset="100%" stop-color="#2D160E" />
      </linearGradient>
      <filter
        id="message-call-alert-tcm-b"
        width="112.5%"
        height="111.9%"
        x="-6.2%"
        y="-4.2%"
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
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0"
        />
      </filter>
      <filter
        id="message-call-alert-tcm-i"
        width="108.9%"
        height="108.5%"
        x="-2.2%"
        y="-2.1%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dx="2" dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feColorMatrix
          in="shadowOffsetOuter1"
          values="0 0 0 0 0.31372549 0 0 0 0 0.231372549 0 0 0 0 0.188235294 0 0 0 1 0"
        />
      </filter>
    </defs>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'IconDefs',
})
</script>

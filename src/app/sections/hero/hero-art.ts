import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-hero-art',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg
      viewBox="0 0 600 530"
      fill="none"
      stroke="#151e37"
      stroke-width="5"
      stroke-linejoin="round"
      stroke-linecap="round"
    >
      <defs>
        <pattern id="dots" width="17" height="17" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2" fill="#8099f6" stroke="none" />
        </pattern>
        <clipPath id="landscape">
          <rect x="416" y="238" width="108" height="103" rx="14" />
        </clipPath>
      </defs>
      <g stroke="none">
        <path
          fill="var(--tint)"
          d="M296 41C362-26 459 23 460 110C565 74 612 201 548 256C618 329 552 435 472 419C470 522 354 546 298 485C233 548 134 508 132 427C40 451-20 346 49 270C-14 189 47 101 129 111C140 27 227-15 296 41Z"
        />
        <path fill="url(#dots)" d="M55 170h140v140H55zM354 362h124v92H354z" />
      </g>
      <g transform="rotate(-7 274 245)">
        <rect x="97" y="112" width="382" height="284" rx="26" fill="#151e37" />
        <rect x="90" y="102" width="382" height="284" rx="26" fill="light-dark(#fff, #dce5ff)" />
        <path d="M90 157v-29q0-26 26-26h330q26 0 26 26v29Z" fill="#375ff5" />
        <g fill="#fff" stroke="none">
          <circle cx="122" cy="130" r="7" />
          <circle cx="146" cy="130" r="7" />
          <circle cx="170" cy="130" r="7" />
        </g>
        <path d="M414 130h27" stroke="white" stroke-width="9" />
        <path d="M197 218l-45 38 45 38M289 218l45 38-45 38M259 204l-33 104" stroke-width="17" />
        <g stroke-width="12">
          <path d="M154 345h43" stroke="#ff966f" />
          <path d="M220 345h85" stroke="#94b0ff" />
          <path d="M328 345h21" stroke="#50c5a5" />
        </g>
      </g>
      <g class="phone">
        <g transform="rotate(10 470 320)">
          <rect x="387" y="186" width="150" height="266" rx="30" fill="#151e37" />
          <rect x="395" y="181" width="150" height="266" rx="30" fill="light-dark(#fff, #dce5ff)" />
          <path d="M452 205h36" stroke-width="9" />
          <g clip-path="url(#landscape)" stroke="none">
            <path fill="#b9d1ff" d="M415 237h110v105H415z" />
            <circle cx="490" cy="267" r="17" fill="#ffce55" />
            <path fill="#40c39b" d="M411 278q55-2 119 61v5H411Z" />
            <path fill="#2451dc" d="M408 348q40-52 122-59v60Z" />
          </g>
          <path d="M422 363h55M422 381h89" stroke-width="8" stroke="#acbbda" />
          <path d="M427 411h41" stroke-width="21" stroke="#345df6" />
          <circle cx="512" cy="411" r="10" fill="#ff9168" stroke="none" />
        </g>
      </g>
      <g class="pointer">
        <path
          d="M285 355l35 102 17-34 32 32 16-16-32-32 35-17Z"
          fill="#151e37"
          stroke="white"
          stroke-width="6"
        />
      </g>
      <g class="flower">
        <path
          fill="#ffda62"
          d="M105 339c6-32 51-32 57 0 27-16 56 15 39 42 32 6 32 50 0 56 17 26-13 57-39 40-6 32-51 32-57 0-27 17-57-14-40-40-32-6-32-50 0-56-17-27 13-58 40-42Z"
        />
        <g transform="rotate(14 134 408)">
          <path d="M116 387v17m34-17v17" stroke-width="10" />
          <path d="M102 422c13 28 51 28 64 0" stroke-width="6" />
        </g>
      </g>
      <path d="M487 25q4 47 46 51-42 6-46 51-5-45-47-51 42-4 47-51Z" fill="#ff986f" class="spark" />
      <path stroke="var(--text)" d="M52 93v32m-16-16h32M321 18v22m-11-11h22M550 434v29m-14-15h28" stroke-width="6" />
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }
    svg {
      width: 100%;
    }
    .flower,
    .spark {
      transform-box: fill-box;
      transform-origin: center;
    }
    @media (prefers-reduced-motion: no-preference) {
      .phone {
        animation: hover-phone 6s ease-in-out infinite;
      }
      .pointer {
        animation: point 5s ease-in-out infinite;
      }
      .spark {
        animation: twinkle 4s ease-in-out infinite;
      }
      .flower {
        transition: transform 650ms cubic-bezier(0.2, 0.8, 0.2, 1.3);
      }
      :host:hover .flower {
        transform: rotate(-24deg);
      }
    }
    @keyframes hover-phone {
      50% {
        transform: translateY(-12px);
      }
    }
    @keyframes point {
      40%,
      55% {
        transform: translate(-13px, -17px);
      }
    }
    @keyframes twinkle {
      50% {
        transform: scale(0.8) rotate(12deg);
      }
    }
  `,
})
export class HeroArt {}

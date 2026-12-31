import { useId } from 'react'

export default function Logo({ className = 'h-9 w-9' }) {
  const gradientId = `logo-gradient-${useId().replace(/:/g, '')}`

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="4" y1="8" x2="45" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF7A00" />
          <stop offset="1" stopColor="#FF4D00" />
        </linearGradient>
      </defs>
      <path
        d="M4 38.2 16.8 8h8.6l3.2 14L38.3 6l7.1 2-6.8 33.1-8.8 1.7 4.1-20.5-9.3 16.2-5-15.7-6.8 18.1L4 38.2Z"
        fill={`url(#${gradientId})`}
      />
    </svg>
  )
}

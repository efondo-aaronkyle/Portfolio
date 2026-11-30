import * as React from "react";

export type IconProps = React.SVGProps<SVGSVGElement>;

/**
 * Cisco Bridge Logo
 * Iconic 9-bar bridge structure representing Cisco Networking Academy
 */
export function CiscoIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M2.5 13.5a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75h-.5a.75.75 0 0 1-.75-.75v-3zm3.5-3a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 .75.75v6a.75.75 0 0 1-.75.75h-.5a.75.75 0 0 1-.75-.75v-6zm3.5-3.5a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 .75.75v9.5a.75.75 0 0 1-.75.75h-.5a.75.75 0 0 1-.75-.75V7zm3.5 1.5a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 .75.75v8a.75.75 0 0 1-.75.75h-.5a.75.75 0 0 1-.75-.75v-8zm3.5-1.5a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 .75.75v9.5a.75.75 0 0 1-.75.75h-.5a.75.75 0 0 1-.75-.75V7zm3.5 3.5a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 .75.75v6a.75.75 0 0 1-.75.75h-.5a.75.75 0 0 1-.75-.75v-6zm3.5 3a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75h-.5a.75.75 0 0 1-.75-.75v-3z" />
    </svg>
  );
}

/**
 * DataCamp Logo
 * Geometric code mark in DataCamp styling
 */
export function DataCampIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M11.45 2.15a1 1 0 0 1 1.1 0l8 5.33a1 1 0 0 1 .45.83v7.38a1 1 0 0 1-.45.83l-8 5.33a1 1 0 0 1-1.1 0l-8-5.33a1 1 0 0 1-.45-.83V8.31a1 1 0 0 1 .45-.83l8-5.33zm-.45 3.12L5 9.27v5.46l6 4v-4.83l-2.4-1.6a.75.75 0 1 1 .83-1.25l2.47 1.65.65-.43V5.27zm2 0v6.97l.65.43 2.47-1.65a.75.75 0 0 1 .83 1.25L14.6 13.9v4.83l6-4V9.27l-6-4z" />
    </svg>
  );
}

/**
 * HackerRank Logo
 * Distinctive bold "H" within an angled hexagon
 */
export function HackerRankIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2a1 1 0 0 1 .5.13l8.66 5a1 1 0 0 1 .5.87v10a1 1 0 0 1-.5.87l-8.66 5a1 1 0 0 1-1 0l-8.66-5A1 1 0 0 1 2 18V8a1 1 0 0 1 .5-.87l8.66-5A1 1 0 0 1 12 2zm-3.5 5.5v9h2.2v-3.4h2.6v3.4h2.2v-9h-2.2v3.4h-2.6V7.5H8.5z" />
    </svg>
  );
}

/**
 * CodeCred Icon
 */
export function CodeCredIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

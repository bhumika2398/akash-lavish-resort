import type { SVGProps } from "react";
const base = (p: SVGProps<SVGSVGElement>) => ({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.4, "aria-hidden": true, ...p });

export const WhatsApp = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.1Z" strokeLinejoin="round" /><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.500-2.200-1.100-.9.9c-1.300-.5-2.200-1.4-2.700-2.700l.9-.9L10.500 7.500Z" strokeLinejoin="round" /></svg>
);
export const Instagram = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.300" cy="6.700" r=".6" fill="currentColor" /></svg>
);
export const Facebook = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M14 21v-8h3l.5-3.500H14V7.800c0-1.100.4-1.800 1.900-1.800h1.800V3.200C17 3.100 16 3 15 3c-2.600 0-4.400 1.600-4.400 4.400v2.100H7.5V13h3.100v8" strokeLinejoin="round" /></svg>
);
export const YouTube = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><rect x="2.500" y="5.500" width="19" height="13" rx="4" /><path d="m10 9 5 3-5 3Z" strokeLinejoin="round" /></svg>
);

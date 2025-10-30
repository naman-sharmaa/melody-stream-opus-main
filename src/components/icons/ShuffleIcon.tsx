import { SVGProps } from "react";

export function ShuffleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 20h3.6c1 0 1.9-.4 2.6-1.1l11.6-11.6c.7-.7 1.6-1.1 2.6-1.1H22" />
      <path d="M22 16.8V20h-3.2" />
      <path d="M2 4h3.6c1 0 1.9.4 2.6 1.1l11.6 11.6c.7.7 1.6 1.1 2.6 1.1H22" />
      <path d="M22 4v3.2h-3.2" />
    </svg>
  );
}
interface BrandLogoProps {
  className?: string;
}

/**
 * Custom geometric editorial monogram for Pranav Hari SRM.
 */
export function BrandLogo({ className = 'h-5 w-5' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="6"
        className="stroke-current opacity-20"
        strokeWidth="1.2"
      />
      <path
        d="M10 26V10H18.2C21.8 10 24.2 12.1 24.2 15.3C24.2 18.5 21.8 20.6 18.2 20.6H13.8V26H10ZM13.8 17.3H17.9C19.6 17.3 20.6 16.5 20.6 15.3C20.6 14.1 19.6 13.3 17.9 13.3H13.8V17.3Z"
        className="fill-current"
      />
      <circle cx="26" cy="24.5" r="2.5" fill="#FF6B35" />
    </svg>
  );
}

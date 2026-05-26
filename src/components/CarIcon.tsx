interface CarIconProps {
  color: string;
}

function CarIcon({ color }: CarIconProps) {
  return (
    <svg
      width="90"
      height="40"
      viewBox="0 0 180 80"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Car icon"
    >
      <path
        d="M35 48 L48 25 H118 L142 48 H160 C167 48 172 53 172 60 V65 H8 V60 C8 53 13 48 20 48 H35Z"
        fill={color}
        stroke="#111"
        strokeWidth="4"
      />
      <circle cx="50" cy="65" r="10" fill="#111" />
      <circle cx="132" cy="65" r="10" fill="#111" />
      <path d="M58 30 H85 V47 H47 L58 30Z" fill="#ffffff" opacity="0.65" />
      <path d="M91 30 H116 L133 47 H91 V30Z" fill="#ffffff" opacity="0.65" />
    </svg>
  );
}

export default CarIcon;

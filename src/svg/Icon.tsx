type Props = {
  color: string;
  size?: number;
};

const Icon = ({ color, size = 100 }: Props) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    {/* <circle cx="50" cy="50" r="40" fill={color} /> */}
    {/* <rect x="10" y="10" width="100" height="50" fill="blue" /> */}
    <path d="M 50 10 L 90 90 L 10 90 Z" fill={color} />

  </svg>
);

export default Icon;

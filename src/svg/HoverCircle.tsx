import { useState } from "react";

const HoverCircle = () => {
  const [hover, setHover] = useState(false);

  return (
    <svg width={200} height={200}>
      <circle
        cx={100}
        cy={100}
        r={60}
        fill={hover ? "orange" : "blue"}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      />
    </svg>
  );
};

export default HoverCircle;
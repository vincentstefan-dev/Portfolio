import React, { useState } from "react";

export default function TiltImage({
  src,
  alt,
  isFeatured,
}: {
  src: string;
  alt: string;
  isFeatured: boolean;
}) {
  const [transform, setTransform] = useState(
    "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)"
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 14;
    const rotateX = -((y - centerY) / centerY) * 14;

    setTransform(
      `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.08)`
    );
  };

  const handleMouseLeave = () => {
    setTransform("perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)");
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`flex items-center justify-center overflow-visible rounded-xl transition-[filter] duration-300 ease-out hover:drop-shadow-[0_0_24px_rgba(34,211,238,0.45)] ${
        isFeatured ? "h-[120px]" : "h-[100px]"
      }`}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-auto object-contain transition-transform duration-150 ease-out"
        style={{
          transform,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      />
    </div>
  );
}

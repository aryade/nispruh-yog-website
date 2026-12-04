"use client";

import Image, { ImageProps } from "next/image";

type WatermarkedImageProps = Omit<ImageProps, "ref">;

export default function WatermarkedImage(props: WatermarkedImageProps) {
  const isFill = "fill" in props && props.fill === true;

  if (isFill) {
    // For fill images, don't wrap - just add watermark as overlay
    return (
      <div className="relative w-full h-full">
        <Image {...props} draggable={false} />
        <div
          className="absolute bottom-4 right-4 text-white text-sm font-light select-none pointer-events-none"
          style={{
            opacity: 0.25,
            textShadow: "0 2px 8px rgba(0, 0, 0, 0.4)",
          }}
        >
          nispruhyog.com
        </div>
      </div>
    );
  }

  // For images with explicit width/height, wrap in relative container
  return (
    <div className="relative">
      <Image {...props} draggable={false} />
      <div
        className="absolute bottom-4 right-4 text-white text-sm font-light select-none pointer-events-none"
        style={{
          opacity: 0.25,
          textShadow: "0 2px 8px rgba(0, 0, 0, 0.4)",
        }}
      >
        nispruhyog.com
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";

export default function AboutPortrait({ src, preview }: { src: string; preview?: string }) {
  return (
    <div className="portrait-frame">
      {preview && <span aria-hidden="true" style={{ backgroundImage: `url("${preview}")` }} />}
      <Image
        src={src}
        alt="Rahul Kotak"
        width={1200}
        height={1500}
        sizes="(max-width: 760px) 100vw, 38vw"
        onLoad={({ currentTarget }) => {
          if (preview && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
            currentTarget.animate([{ opacity: 0 }, { opacity: 1 }], {
              duration: 850,
              easing: "ease-out",
            });
          }
        }}
      />
    </div>
  );
}

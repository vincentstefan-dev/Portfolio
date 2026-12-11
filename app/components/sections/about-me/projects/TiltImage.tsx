import Image from "next/image";
export default function TiltImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="flex aspect-[4/3] max-h-40 min-h-24 items-center justify-center overflow-hidden rounded-xl bg-blue-950/25 p-2">
      <Image width={220} height={165} sizes="220px"
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain transition-transform duration-200 motion-safe:group-hover:scale-105"
      />
    </div>
  );
}

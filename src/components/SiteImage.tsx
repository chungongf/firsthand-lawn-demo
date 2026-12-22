import { withBasePath } from "@/lib/site";

type SiteImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
};

export function SiteImage({
  src,
  alt,
  className,
  priority = false,
  width,
  height,
}: SiteImageProps) {
  return (
    // Static export on GitHub Pages uses unoptimized local assets with an explicit base path.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={withBasePath(src)}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

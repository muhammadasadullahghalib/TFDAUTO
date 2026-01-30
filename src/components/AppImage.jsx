import { useState } from "react";

const fallbackSrc =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'><defs><linearGradient id='g' x1='0' x2='1'><stop offset='0' stop-color='%230f1116'/><stop offset='1' stop-color='%231a1f27'/></linearGradient></defs><rect width='100%25' height='100%25' fill='url(%23g)'/><circle cx='980' cy='120' r='120' fill='%23f4b16d' fill-opacity='0.18'/></svg>";

export default function AppImage({ src, alt, className, fallback, ...rest }) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        const next = fallback || fallbackSrc;
        if (imgSrc !== next) {
          setImgSrc(next);
        }
      }}
      {...rest}
    />
  );
}

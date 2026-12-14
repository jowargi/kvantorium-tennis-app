import { FC } from "react";

interface ImgProps {
  src?: string | Blob;
  alt?: string;
  loading?: "eager" | "lazy";
  className?: string;
}

const Img: FC<ImgProps> = ({ src, alt, loading, className }) => {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading={loading} className={className} />
  );
};

export default Img;

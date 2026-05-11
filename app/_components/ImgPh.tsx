type ImgPhProps = {
  label?: string;
  w?: string | number;
  h?: string | number;
  ratio?: string | number;
};

export default function ImgPh({ label, w = "100%", h = 120, ratio }: ImgPhProps) {
  return (
    <div className="tc-img-ph" style={{ width: w, height: ratio ? undefined : h, aspectRatio: ratio }}>
      {label || "image"}
    </div>
  );
}

export default function ImgPh({ label, w = "100%", h = 120, ratio }) {
  return (
    <div className="tc-img-ph" style={{ width: w, height: ratio ? undefined : h, aspectRatio: ratio }}>
      {label || "image"}
    </div>
  );
}

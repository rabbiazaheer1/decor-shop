export default function SectionHeading({
  eyebrow,
  title,
  align = "center",
  light = false,
}) {
  const alignClass = align === "left" ? "text-left" : "text-center";
  const dividerAlign = align === "left" ? "" : "mx-auto";

  return (
    <div className={`${alignClass} mb-12`}>
      {eyebrow && (
        <p
          className={`tracking-[0.3em] text-sm font-medium mb-3 ${
            light ? "text-gray-300" : "text-gray-400"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl md:text-4xl font-extrabold mb-4 ${
          light ? "text-white" : "text-[#1a2130]"
        }`}
      >
        {title}
      </h2>
      <div className={`w-16 h-px ${dividerAlign} ${light ? "bg-gray-500" : "bg-gray-400"}`} />
    </div>
  );
}

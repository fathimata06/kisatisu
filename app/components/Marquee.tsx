interface MarqueeProps {
  items: string[];
  separator?: string;
  reverse?: boolean;
  className?: string;
}

export default function Marquee({
  items,
  separator = "\u2022",
  reverse = false,
  className = "",
}: MarqueeProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className={`marquee-track ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-6 px-6 whitespace-nowrap"
          >
            <span>{item}</span>
            <span className="text-current opacity-30">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

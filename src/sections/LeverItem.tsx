import Image, { StaticImageData } from "next/image";

export function TipStar({
  starIco,
  star,
}: {
  starIco: StaticImageData;
  star: number;
}) {
  return (
    <div className="absolute bottom-2 right-3 flex justify-end items-center gap-1">
      {Array.from({ length: star }, (_, i) => {
        return (
          <Image src={starIco} alt="" className="w-6 select-none" key={i} />
        );
      })}
    </div>
  );
}
export function TipInfo({
  lever,
  leverBg,
  tipColor,
}: {
  lever: number;
  leverBg: StaticImageData;
  tipColor: string;
}) {
  return (
    <div className="w-16 h-6 relative">
      <Image src={leverBg} alt="" className="w-16 h-6 select-none" />
      <p
        className="absolute  left-7 top-1 text-xs font-[EXO2Itaic] font-bold"
        style={{ color: tipColor }}
      >
        LV.{lever}
      </p>
    </div>
  );
}

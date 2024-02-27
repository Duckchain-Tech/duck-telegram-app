import { formatTimestamp, formatTimestampSimbel } from "@/utils/formatTime";
import { twMerge } from "tailwind-merge";

export function TimeLabel(props: { className?: string; label: number }) {
  return (
    <div
      className={twMerge(
        " text-xs leading-[1.125rem] text-[#999999]",
        props.className
      )}
    >
      {formatTimestamp(props.label)}
    </div>
  );
}
export function SimbelTimeLabel(props: { className?: string; label: number }) {
  return (
    <div
      className={twMerge(
        " text-xs leading-[1.125rem] text-[#999999]",
        props.className
      )}
    >
      {formatTimestampSimbel(props.label)}
    </div>
  );
}
export function LightText({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={twMerge(
        "font-light  text-xs leading-[1.125rem] text-[#999999]",
        className
      )}
    >
      {label}
    </div>
  );
}
export function MediumText({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={twMerge(
        "font-medium text-sm leading-[1.375rem] flex items-center",
        className
      )}
    >
      {label}
      {children}
    </div>
  );
}
export function NormalLabel({
  label,
  value,
  className,
}: {
  label: string;
  value: number | string;
  className?: string;
}) {
  return (
    <div className={twMerge("text-[0.625rem] leading-[0.875rem]", className)}>
      <span className="text-white/60">{label}: </span>
      <span className="text-[#FFDA00]">{value}</span>
    </div>
  );
}
export function NormalText({
  label,
  className,
}: {
  label: React.ReactNode;
  className?: string;
}) {
  return <p className={twMerge("text-xs leading-tight", className)}>{label}</p>;
}

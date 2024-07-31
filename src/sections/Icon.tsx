import { twMerge } from "tailwind-merge";

export function Icon({
  label,
  icon,
  className,
  iconClass,
  onClick,
}: {
  label: React.ReactNode;
  icon: string;
  className: string;
  iconClass: string;
  onClick?: () => void;
}) {
  return (
    <div
      className={twMerge("flex justify-start items-center gap-1", className)}
      onClick={onClick}
    >
      <img
        src={icon}
        alt=""
        className={twMerge("cursor-pointer select-none", iconClass)}
      />
      <div className="text-nowrap">{label}</div>
    </div>
  );
}
export interface TokenType {
  className?: string;
  iconClass?: string;
  icon: string;
  name?: React.ReactNode;
  children?: React.ReactNode;
  onClick?: () => void;
}

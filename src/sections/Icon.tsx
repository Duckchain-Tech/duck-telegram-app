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
export function Token({
  className,
  iconClass,
  icon,
  name,
  children,
  onClick,
}: TokenType) {
  return (
    <div
      className={twMerge(
        "flex items-center gap-2 font-DinPro text-lg font-bold",
        className,
        "leading-none"
      )}
      onClick={onClick}
    >
      {children}

      <img className={twMerge("w-6", iconClass)} src={icon} alt="" />
      {typeof name === "string" ? <div>{name}</div> : name}
    </div>
  );
}
export function IconText({
  label,
  ico,
  icoClass,
  className,
}: {
  label: string;
  ico: string;
  icoClass?: string;
  className?: string;
}) {
  return (
    <span className="inline-flex align-bottom">
      <Icon
        label={label}
        icon={ico}
        iconClass={twMerge("w-4", icoClass)}
        className={twMerge("ml-1  text-[#FFDA00]  font-semibold", className)}
      />
    </span>
  );
}

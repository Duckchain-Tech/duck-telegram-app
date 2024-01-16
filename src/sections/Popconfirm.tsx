import { useState } from "react";

export default function Popconfirm({
  label,
  children,
}: {
  label: React.ReactNode;
  children: React.ReactNode;
}) {
  const [show, setShow] = useState<boolean>(false);
  return (
    <div
      className="relative"
      onMouseOver={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && (
        <div className="tooltip-box min-w-[18rem] px-4 py-2 rounded-lg border-[#FFFFFF14] bg-white text-black absolute top-6 -left-8 text-sm z-20">
          {label}
        </div>
      )}
    </div>
  );
}

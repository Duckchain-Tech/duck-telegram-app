import { useRouter } from "next/navigation";

function Textitem({
  step,
  label,
  children,
}: {
  step: number;
  label: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex justify-start items-center gap-2 z-20">
      <div className="w-8 h-8 rounded-full bg-[#FFDA00] flex items-center justify-center font-black text-sm leading-tight">
        {step}
      </div>
      <div className="flex justify-between items-end flex-grow ">
        {label}
        {children}
      </div>
    </div>
  );
}
export default function FriendText() {
  const router = useRouter();
  return (
    <div className="font-[EXO] mb-3">
      <div className="flex flex-col gap-5 relative">
        <Textitem
          step={1}
          label={
            <p className="font-semibold text-sm leading-tight">
              Every successful invitation <br /> gives you{" "}
              <span className="font-bold text-base font-[EXO2]">
                1 QUACK BOX
              </span>
            </p>
          }
        />
        <div className="absolute z-10 top-6 left-4 w-px h-10 bg-black"></div>
        <Textitem
          step={2}
          label={
            <p className="font-semibold text-sm leading-tight">
              Each Quack Box contains
              <br />
              <span className="font-bold text-base font-[EXO2]">
                100~500 DUCK
              </span>
            </p>
          }
          children={
            <span
              className="font-semibold text-xs leading-tight border-b border-black cursor-pointer"
              onClick={() => router.push("/box-records")}
            >
              Record
            </span>
          }
        />
      </div>
    </div>
  );
}

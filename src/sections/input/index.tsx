"use client";
interface InputType {
  placeholder?: string;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  change: (e: any) => void;
  value?: number | string;
  type?: string;
}

export default function Input(props: InputType) {
  const { placeholder, startAdornment, endAdornment, change, value, type } =
    props;

  return (
    <div className="flex items-center gap-2 rounded-[1.25rem] mt-6 bg-white text-black px-4 ">
      {startAdornment}
      <input
        className="h-16 flex-1 bg-transparent outline-none font-[EXO] font-semibold placeholder:text-[#DAEAE3] placeholder:text-base"
        type={type ?? "text"}
        placeholder={placeholder}
        value={value}
        onChange={(e: any) => change(e.target.value)}
      />
      {endAdornment}
    </div>
  );
}

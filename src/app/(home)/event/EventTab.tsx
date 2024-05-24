import { useRouter, usePathname } from "next/navigation";
import { Season, World } from "@/sections/EventTabIco";
export default function EventTab() {
  const router = useRouter();
  const path = usePathname();
  const isEvent = path === "/event/event";
  return (
    <div className="fixed left-1/2 z-20 -translate-x-1/2 bottom-[6.5rem] text-white flex justify-center items-center">
      <World
        color="#0D0C00"
        bg={isEvent ? "white" : "#FFDA00"}
        onClick={() => router.push("/event/world")}
      />
      <Season
        color="#0D0C00"
        bg={isEvent ? "#FFDA00" : "white"}
        onClick={() => router.push("/event/event")}
      />
    </div>
  );
}

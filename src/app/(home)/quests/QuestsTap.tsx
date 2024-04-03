import { twMerge } from "tailwind-merge";

interface MenuType {
  name: React.ReactNode;
}
export default function QuestsTap(props: {
  className?: string;
  menu: MenuType[];
}) {
  const { menu, className } = props;

  return (
    <div className={twMerge("text-white", className)}>
      {menu.map((item) => (
        <div>{item.name}</div>
      ))}
    </div>
  );
}

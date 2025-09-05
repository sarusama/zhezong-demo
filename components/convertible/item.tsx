import type { FC } from "react";

interface ItemPropsType {
  name: string;
  quality: string;
  number: number;
}

const Item: FC<ItemPropsType> = ({
  name,
  quality,
  number,
}) => {
  return (
    <div className="flex text-white">
      <div className="flex-1 min-w-0 rounded-full bg-[#262626] flex items-center px-4 text-xs">
        {name}({quality}%)
      </div>
      <div className="rounded-full w-11.25 h-11.25 flex items-center justify-center bg-[#262626]">x{number}</div>
    </div>
  );
};

export default Item;

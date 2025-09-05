import type { FC } from "react";
import Image from "next/image";

interface ItemGoodType {
  name: string;
  quality: string;
}

interface ItemPropsType {
  orderId: string;
  date: string;
  category: string;
  good: ItemGoodType;
  number: number;
}

const Item: FC<ItemPropsType> = ({
  orderId,
  date,
  category,
  good,
  number,
}) => {
  return (
    <div className="w-full py-3 px-6.5">
      <div className="text-[#5F5F5F] text-xs pb-1.5">{date}</div>
      <div className="flex w-full gap-3 items-center">
        <Image src={category === 'pod' ? '/assets/pods.png' : '/assets/vape.png'} alt="device" className="w-12.5 h-12.5" width={50} height={50} />
        <div className="flex-1 min-w-0">
          <div className="flex text-white pb-0.5">
            <div className="flex-1 min-w-0 text-xs">Smart {category === 'pod' ? 'Pods' : 'Vape'}{good.name === '' ? '' : `:${good.name}(${good.quality})`}</div>
            <div className="text-sm">x {number}</div>
          </div>
          <div className="text-[#5F5F5F] text-xs">ORDER:{orderId}</div>
        </div>
      </div>
    </div>
  );
};

export default Item;
export type { ItemPropsType };

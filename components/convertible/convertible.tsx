import type { FC } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Item from "./item";
import RedeemItem from "./redeem-item";

interface ItemType {
  id: string;
  name: string;
  quality: string;
  number: number;
  redeem: boolean;
}

interface ConvertiblePropsType {
  className?: string;
  list: Array<ItemType>;
}

const Convertible: FC<ConvertiblePropsType> = ({
  className,
  list,
}) => {
  const router = useRouter();

  // 跳转到兑换历史
  const handleToPickupRecord = () => {
    router.push('/pickup-record');
  };

  return (
    <div className={`${className}`}>
      <div className="pb-3.5 flex flex-col gap-1.5">
        {list.map((item) => {
          return item.redeem ? <RedeemItem key={item.id} {...item} /> : <Item key={item.id} {...item} />
        })}
      </div>
      <div className="flex text-xs pb-2.5">
        <div className="flex-1 min-w-0 text-[#5F5F5F]">Wallet Address</div>
        <div className="text-white flex items-center gap-0.75">
          0x8dea...9Fec
          <Image src="/assets/history.svg" alt="history" className="w-4 h-4" width={16} height={16} onClick={handleToPickupRecord} />
        </div>
      </div>
      <div className="flex text-xs">
        <div className="flex-1 min-w-0 text-[#5F5F5F]">Order Number</div>
        <div className="text-white">202504211136</div>
      </div>
    </div>
  );
};

export default Convertible;

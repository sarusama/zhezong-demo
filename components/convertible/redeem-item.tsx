import Image from "next/image";
import type { FC } from "react";

interface RedeemItemPropsType {
  name: string;
  quality: string;
  number: number;
}

const RedeemItem: FC<RedeemItemPropsType> = ({
  name,
  quality,
  number,
}) => {
  return (
    <div className="flex text-white">
      <div className="flex-1 min-w-0 rounded-full flex items-center px-4 inset-ring-[#2D2D2D] inset-ring text-xs">
        Redeemed:{name}({quality}%)x{number}
      </div>
      <div className="rounded-full w-11.25 h-11.25 flex items-center justify-center inset-ring-[#2D2D2D] inset-ring">
        <Image src="/assets/correct.svg" alt="correct" className="w-6 h-6" width={24} height={24} />
      </div>
    </div>
  );
};

export default RedeemItem;

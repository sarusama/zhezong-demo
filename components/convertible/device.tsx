"use client";

import Image from "next/image";
import type { FC } from "react";

interface DevicePropsType {
  category: string;
  className: string;
  onRedeem: (category: string) => void;
}

const Device: FC<DevicePropsType> = ({
  category,
  className,
  onRedeem,
}) => {
  const handleRedeem = () => {
    onRedeem(category);
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image src={category === 'pod' ? '/assets/pods.png' : '/assets/vape.png'} alt="logo" className="w-12.5 h-12.5" width={50} height={50} />
      <div className="flex-1 min-w-0">
        <div className="pb-0.5 text-3.5 text-white">{category === 'pod' ? 'Smart Pods' : 'Gen2 Vapes'}</div>
        <div className="flex items-center text-xs">
          <div className="text-[#747474] flex items-center gap-0.5">
            <Image src="/assets/box.svg" alt="inventory" className="w-2.5 h-2.5" width={10} height={10} />
            Inventory:
          </div>
          <div className="text-white">100</div>
        </div>
      </div>
      <div className="text-3 text-white py-1 px-2.75 bg-[#FF4C33] rounded-full" onClick={handleRedeem}>Redeem</div>
    </div>
  );
};

export default Device;

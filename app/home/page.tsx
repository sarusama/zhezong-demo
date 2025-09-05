"use client";

import { defaultToast } from "@/utils/toase";
import Image from "next/image";
import { useRef } from "react";
import type { ChangeEvent } from "react";
import { useRouter } from "next/navigation";

const HomePage =() => {
  const captureRef = useRef<HTMLInputElement | null>(null);
  // 路由
  const router = useRouter();
  // 复制到剪切板
  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText("315351");
      defaultToast("复制成功");
    } catch (error) {
      defaultToast("复制失败");
    }
  };

  // 扫二维码
  const handleToScanQrcode = () => {
    captureRef.current?.click();
  };

  // 扫二维码
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    // console.log('event', event);
    // const files = event.target.files;

    defaultToast("扫码成功 解码二维码");

    router.replace("/convertible");
  };

  return (
    <div className="flex flex-col items-center justify-between min-h-screen pt-10.5">
      <input type="file" capture="environment" ref={captureRef} className="absolute top-0 left-0 opacity-0" onChange={handleFileChange} />
      <div className="pt-4.25 px-6.5 w-full">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <div className="py-1 pl-1 pr-2.25 bg-[#171717] rounded-full flex items-center gap-0.5 text-white" onClick={handleCopyToClipboard}>
              <Image src="/assets/referral.svg" alt="referral" className="w-6 h-6" width={24} height={24} />
              Referral Code: 315351
              <Image src="/assets/copy.svg" alt="copy" className="w-3.5 h-3.5" width={14} height={14} />
            </div>
            <Image src="/assets/QR.svg" alt="qr" className="w-6 h-6" width={24} height={24} onClick={handleToScanQrcode} />
          </div>
          <Image src="/assets/wallet.svg" alt="wallet" className="w-6 h-6" width={24} height={24} />
        </div>
      </div>
      <div className="pb-4.75 grid grid-cols-5 bg-[#121314] w-full">
        <div className="py-2.75 flex items-center justify-center">
          <Image src="/assets/home.svg" alt="home" className="w-8 h-8" width={32} height={32} />
        </div>
        <div className="py-2.75 flex items-center justify-center">
          <Image src="/assets/vape.svg" alt="vape" className="w-8 h-8" width={32} height={32} />
        </div>
        <div className="py-2.75 relative">
          <Image src="/assets/NFT.svg" alt="nft" className="absolute bottom-2.75 left-1/2 w-16.25 h-16.25 -translate-x-1/2" width={65} height={65} />
        </div>
        <div className="py-2.75 flex items-center justify-center">
          <Image src="/assets/shop.svg" alt="shop" className="w-8 h-8" width={32} height={32} />
        </div>
        <div className="py-2.75 flex items-center justify-center">
          <Image src="/assets/mine.svg" alt="mine" className="w-8 h-8" width={32} height={32} />
        </div>
      </div>
    </div>
  );
};

export default HomePage;

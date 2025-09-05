"use client";

import Image from "next/image";
import type { FC } from "react";
import {
  Navbar, 
  NavbarBrand, 
  NavbarContent, 
  NavbarItem, 
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem
} from "@heroui/navbar";
import { useRouter } from "next/navigation";

interface HeaderPropsType {
  needBack: boolean;
  needClose: boolean;
  children: string;
}

const Header: FC<HeaderPropsType> = ({
  needBack = false,
  needClose = false,
  children,
}) => {
  // 路由
  const router = useRouter();
  // 返回
  const handleBack = () => {
    router.back();
  };
  return (
    <div className="flex items-center w-full py-1 px-3.25">
      <div className="min-w-6">
        {needBack ? <Image src="/assets/back.svg" alt="back" className="w-6 h-6" width={24} height={24} onClick={handleBack} /> : null}
      </div>
      <div className="text-2xl text-white text-center flex-1 min-w-0">{children}</div>
      <div className="min-w-6">
        {needClose ? <Image src="/assets/close.svg" alt="close" className="w-6 h-6" width={24} height={24} /> : null}
      </div>
    </div>
  );
};

export default Header;

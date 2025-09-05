"use client";

import { useState } from "react";
import Devices from "@/components/convertible/devices";
import Header from "@/components/header";
import ConvertibleItem from "@/components/convertible/convertible";
import { Drawer, DrawerBody, DrawerContent, DrawerFooter, DrawerHeader } from "@heroui/drawer";
import Block from "@/components/convertible/block";
import Image from "next/image";
import { Input } from "@heroui/input";
import Segment from "@/components/segment";
import { formatDate } from "@/utils/format";

interface ItemType {
  id: string;
  name: string;
  quality: string;
  number: number;
  redeem: boolean;
}

const Convertible = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isStateOpen, setIsStateOpen] = useState<boolean>(false);
  const [category, setCategory] = useState<string>("");
  const [state, setState] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [flavor, setFlavor] = useState<string>("");
  const [nicotine, setNicotine] = useState<string>("");
  const [redeemInfo, setRedeemInfo] = useState<{
    flavor: string;
    nicotine: string;
    quantity: number;
    date: Date | number;
  } | null>(null);
  const [list, setList] = useState<Array<ItemType>>([
    {
      id: 'oolongtea0',
      name: 'Oolong Tea',
      quality: '0',
      number: 10,
      redeem: false,
    },
    {
      id: 'electric0',
      name: 'Electric Blue Razz',
      quality: '2',
      number: 18,
      redeem: false,
    },
  ]);
  const flavors = [{ label: "Oolong Tea", value: "Oolong Tea" }, { label: "Electric Blue Razz", value: "Electric Blue Razz" }];
  const nicotines = [
    {
      label: "0%",
      value: "0",
    },
    {
      label: "2%",
      value: "2",
    },
  ];

  const handleRedeem = (categoryString: string) => {
    setIsOpen(true);
    setCategory(categoryString);
  };

  // 提交
  const handleConfirm = () => {
    setRedeemInfo({
      date: Date.now(),
      flavor,
      quantity,
      nicotine,
    });
    const findIndex = list.findIndex((item) => item.name === flavor && !item.redeem);
    const redeemIndex = list.findIndex((item) => item.name === flavor && item.redeem);
    const newList = list.splice(0);

    if (findIndex > -1) {
      // 肯定要有未核销的才能进行核销
      // 如果已经有了核销过的
      // 没有核销过的
      newList[findIndex].number = newList[findIndex].number - quantity;
      if (redeemIndex > -1) {
        newList[redeemIndex].number = newList[redeemIndex].number + quantity;
      } else {
        newList.push({
          id: `${newList[findIndex].name}1`,
          name: flavor,
          quality: newList[findIndex].quality,
          number: quantity,
          redeem: true,
        });
      }
      if (newList[findIndex].number === 0) {
        newList.splice(findIndex, 1)
      }
    }

    setList(newList);

    setFlavor("");
    setQuantity(1);
    setNicotine("");

    setIsOpen(false);
    setIsStateOpen(true);
  };

  // 完成
  const handleDone = () => {
    setIsStateOpen(false);
  };

  const handleMinus = () => {
    setQuantity((oldQuantity) => {
      if (oldQuantity === 1) {
        return oldQuantity;
      } else {
        return oldQuantity - 1;
      }
    });
  };

  const handlePlus = () => {
    setQuantity((oldQuantity) => {
      const item = list.find((item) => item.name === flavor);
      if (item) {
        if (oldQuantity >= item.number) {
          return oldQuantity;
        } else {
          return oldQuantity + 1;
        }
      } else {
        return oldQuantity;
      }
    });
  };

  const handleChangeFlavor = (newFlavor: string) => {
    setFlavor(newFlavor);
  };

  const handleChangeNicotine = (newNicotine: string) => {
    setNicotine(newNicotine);
  };

  return (
    <div>
      <Header needBack={false} needClose={true}>Convertible Items</Header>
      <div className="py-6 px-6.5">
        <ConvertibleItem className="p-4 rounded-xl inset-ring inset-ring-[#2D2D2D]" list={list} />
        <Devices onRedeem={handleRedeem} />
      </div>
      <Drawer isOpen={isOpen} placement="bottom" className="bg-[#101010]">
        <DrawerContent>
          <DrawerBody>
            <div className="pb-4">
              <div className="text-white text-lg">Redeem {category === 'pod' ? 'Smart Pods' : 'Gen2 Vapes'}</div>
            </div>
            <div className="flex flex-col gap-4">
              <Block title="Flavor">
                <div>
                  <Segment options={flavors} onChange={handleChangeFlavor} />
                </div>
              </Block>
              <Block title="Nicotine Level">
                <div>
                  <Segment options={nicotines} onChange={handleChangeNicotine} />
                </div>
              </Block>
              <Block title="Quantity">
                <div className="bg-[#212122] flex rounded-2 text-white items-center">
                  <div className="p-1.5" onClick={handleMinus}>
                    <Image src="/assets/minus.svg" alt="minus" className="w-7 h-7" width={28} height={28} />
                  </div>
                  <div className="text-center flex-1 min-w-0 text-white text-medium">{quantity}</div>
                  <div className="p-1.5" onClick={handlePlus}>
                    <Image src="/assets/plus.svg" alt="minus" className="w-7 h-7" width={28} height={28} />
                  </div>
                </div>
              </Block>
            </div>
            <div className="flex text-xs">
              <div className="flex items-center text-[#747474] gap-0.5">
                <Image src="/assets/box.svg" alt="inventory" className="w-2.5 h-2.5" width={10} height={10} />
                Inventory:
              </div>
              <div className="text-white">100</div>
            </div>
          </DrawerBody>
          <DrawerFooter>
            <div className="rounded-full py-2 text-center text-white text-xs bg-[#FF4C33] w-full" onClick={handleConfirm}>Confirm</div>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <Drawer isOpen={isStateOpen} placement="bottom" className="bg-[#101010]">
        <DrawerContent>
          <DrawerBody className="pt-11 flex flex-col items-center">
            <Image src="/assets/success.svg" alt="success" className="w-6 h-6" width={24} height={24} />
            <div className="text-white pt-2 pb-4">Redeem Sucess!</div>
            <div className="inset-ring inset-ring-[#2D2D2D] p-4 w-full">
              <div className="text-white flex items-center gap-1 pb-3.5">
                <Image src="/assets/location.svg" alt="location" className="w-6 h-6" width={24} height={24} />
                Korea Store No.1
              </div>
              <div className="bg-[#2D2D2D] w-full h-0.5"></div>
              <div className="flex pt-3.5 pb-2.5">
                <div className="text-[#5F5F5F] flex-1 min-w-0">Redeem date</div>
                <div className="text-white">{redeemInfo ? formatDate(redeemInfo.date, 'EM dd,yyyy HH:mm:ss') : ''}</div>
              </div>
              <div className="flex">
                <div className="text-[#5F5F5F] flex-1 min-w-0">Redeem item</div>
                <div className="text-white">{redeemInfo?.flavor}({redeemInfo?.nicotine}%)x{redeemInfo?.quantity}</div>
              </div>
            </div>
          </DrawerBody>
          <DrawerFooter>
            <div className="rounded-full py-2 text-center text-white text-xs bg-[#FF4C33] w-full" onClick={handleDone}>Done</div>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default Convertible;

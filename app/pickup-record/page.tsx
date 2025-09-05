"use client";

import Header from "@/components/header";
import Item from "@/components/pickup-record/item";
import type { ItemPropsType } from "@/components/pickup-record/item";

const PickupRecord = () => {
  const list = [
    {
      orderId: "202504211136",
      date: "Jan 1, 2011 18:23:10",
      category: "pod",
      good: {
        name: "OolongTea",
        quality: "0%",
      },
      number: 1,
    },
    {
      orderId: "202504211137",
      date: "Jan 1, 2011 19:23:10",
      category: "pod",
      good: {
        name: "OolongTea",
        quality: "0%",
      },
      number: 1,
    },
    {
      orderId: "202504211140",
      date: "Jan 1, 2011 20:23:10",
      category: "vape",
      good: {
        name: "",
        quality: "",
      },
      number: 1,
    },
  ];

  return (
    <div>
      <Header needBack={true} needClose={false}>Pick Record</Header>
      <div className="py-3">
        {list.map((item) => (<Item key={item.orderId} {...item} />))}
      </div>
    </div>
  );
};

export default PickupRecord;

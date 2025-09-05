
import type { FC } from "react";
import Device from "./device";

interface DevicesPropsType {
  className?: string;
  onRedeem: (category: string) => void;
}

const Devices: FC<DevicesPropsType> = ({
  className,
  onRedeem,
}) => {
  const items = [
    {
      category: 'pod',
    },
    {
      category: 'vape',
    },
  ];

  const handleRedeem = (category: string) => {
    onRedeem(category);
  };

  return (
    <div className={`${className}`}>
      {items.map((item) => (
        <Device className="mb-4.5" key={item.category} {...item} onRedeem={handleRedeem} />
      ))}
    </div>
  );
};

export default Devices;

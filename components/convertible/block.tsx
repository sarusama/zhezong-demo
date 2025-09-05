import type { FC, ReactNode } from "react";

interface BlockPropsType {
  title: string;
  children: ReactNode;
}

const Block: FC<BlockPropsType> = ({
  title,
  children,
}) => {
  return (
    <div>
      <div className="text-xs text-[#5F5F5F] pb-2">{title}</div>
      <div>
        {children}
      </div>
    </div>
  );
};

export default Block;

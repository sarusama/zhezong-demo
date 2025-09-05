import { useState, type FC } from "react";

interface OptionType {
  label: string;
  value: string;
}

interface SegmentPropsType {
  options: Array<OptionType>;
  onChange: (option: string) => void;
}

const Segment: FC<SegmentPropsType> = ({
  options,
  onChange,
}) => {
  const [selected, setSelected] = useState<string>("");

  const handleSelect = (value: string) => () => {
    setSelected(value);
    onChange(value);
  };

  return (
    <div className="flex gap-2">
      {options.map((option) => (
        <div
          key={option.value}
          className={`text-xs py-2.75 text-center rounded-full flex-1 min-w-0 ${selected === option.value ? 'text-[#FF4C33] bg-transparent inset-ring-[#FF4C33] inset-ring' : 'text-white bg-[#212122]'}`}
          onClick={handleSelect(option.value)}
        >
          {option.label}
        </div>
      ))}
    </div>
  );
};

export default Segment;

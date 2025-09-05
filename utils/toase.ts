import { addToast } from "@heroui/toast";

const defaultToast = (title: string = "", description: string = "") => {
  addToast({
    title,
    description,
  });
};

export { defaultToast };

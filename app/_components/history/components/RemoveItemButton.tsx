import { Button } from "@heroui/react";
import { XSquare } from "lucide-react";

type RemoveItemButtonProps = {
  itemId: string;
  removeItem: (id: string) => void;
};

export default function RemoveItemButton({
  itemId,
  removeItem,
}: RemoveItemButtonProps) {
  return (
    <Button
      isIconOnly
      onPress={() => removeItem(itemId)}
      className="text-gray-6 hover:text-error-1 size-auto bg-transparent hover:bg-transparent"
    >
      <XSquare />
    </Button>
  );
}

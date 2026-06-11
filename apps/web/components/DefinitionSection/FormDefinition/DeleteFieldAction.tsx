import { IconButton } from "@repo/ui";
import { useBoundStore } from "../../../store/formEditorStore";

interface DeleteFieldActionProps {
  definitionId: string;
  isVisible?: boolean;
}

const DeleteFieldAction = ({
  definitionId,
  isVisible,
}: DeleteFieldActionProps) => {
  const deleteField = useBoundStore((store) => store.deleteField);

  if (!isVisible) {
    return null;
  }

  const onClick = () => {
    deleteField({ id: definitionId });
  };

  return (
    <IconButton
      iconName="DeleteForever"
      tooltipTitle="Remove"
      onClick={onClick}
    />
  );
};

export { DeleteFieldAction };

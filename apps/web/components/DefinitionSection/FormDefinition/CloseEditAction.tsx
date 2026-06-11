import { IconButton } from "@repo/ui";
import { useBoundStore } from "../../../store/formEditorStore";
import { publish } from "../../../events";

interface CloseEditActionProps {
  isVisible?: boolean;
}

const CloseEditAction = ({ isVisible }: CloseEditActionProps) => {
  const setFieldUnderEdit = useBoundStore((state) => state.setFieldUnderEdit);

  if (!isVisible) {
    return null;
  }

  const onClick = () => {
    publish("onLeaveForm", { proceed: () => setFieldUnderEdit(null) });
  };

  return (
    <IconButton
      iconName="CloseOutlined"
      tooltipTitle="Cancel"
      onClick={onClick}
    />
  );
};

export { CloseEditAction };

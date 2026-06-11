import { IconButton } from "@repo/ui";
import { useBoundStore } from "../../../store/formEditorStore";
import { publish } from "../../../events";

interface ToggleEditActionProps {
  definitionId: string;
  isVisible?: boolean;
}

const ToggleEditAction = ({
  definitionId,
  isVisible,
}: ToggleEditActionProps) => {
  const setFieldUnderEdit = useBoundStore((state) => state.setFieldUnderEdit);
  const fieldUnderEdit = useBoundStore((state) => state.fieldUnderEdit);

  if (!isVisible) {
    return null;
  }

  const onClick = () => {
    if (fieldUnderEdit !== null) {
      publish("onLeaveForm", {
        proceed: () => setFieldUnderEdit(definitionId),
      });
    } else {
      setFieldUnderEdit(definitionId);
    }
  };

  return <IconButton iconName="Edit" tooltipTitle="Edit" onClick={onClick} />;
};

export { ToggleEditAction };

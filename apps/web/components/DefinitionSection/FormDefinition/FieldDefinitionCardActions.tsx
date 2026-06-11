import { Stack } from "@mui/material";
import { useBoundStore } from "../../../store/formEditorStore";
import { ToggleEditAction } from "./ToggleEditAction";
import { CloseEditAction } from "./CloseEditAction";
import { DeleteFieldAction } from "./DeleteFieldAction";

type FieldDefinitionCardActionProps = { definitionId: string };

const FieldDefinitionCardActions = ({
  definitionId,
}: FieldDefinitionCardActionProps) => {
  const fieldUnderEdit = useBoundStore((state) => state.fieldUnderEdit);

  const editing = fieldUnderEdit === definitionId;

  return (
    <Stack direction="row">
      <ToggleEditAction isVisible={!editing} definitionId={definitionId} />
      <CloseEditAction isVisible={editing} />
      <DeleteFieldAction isVisible={!editing} definitionId={definitionId} />
    </Stack>
  );
};

export { FieldDefinitionCardActions };

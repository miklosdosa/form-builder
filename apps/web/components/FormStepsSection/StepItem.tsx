import { Paper } from "@mui/material";
import { useBoundStore } from "../../store/formEditorStore";
import { publish } from "../../events";
import { FormStep } from "../../store/formEditorStore.types";
import { paperSx } from "./StepItem.styles";

const StepItem = ({ step }: { step: FormStep }) => {
  const selected = useBoundStore((state) => state.selectedStep);
  const setSelectedStep = useBoundStore((state) => state.setSelectedStep);

  const stepId = step.id;
  const isSelected = selected === stepId;

  const handleSelectStep = () => {
    if (isSelected) {
      return;
    }
    if (useBoundStore.getState().fieldUnderEdit !== null) {
      publish("onLeaveForm", { proceed: () => setSelectedStep(stepId) });
    } else {
      setSelectedStep(stepId);
    }
  };

  return (
    <Paper onClick={handleSelectStep} sx={paperSx(isSelected)}>
      {step.name}
    </Paper>
  );
};

export { StepItem };

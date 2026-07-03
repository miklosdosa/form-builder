import { Paper } from "@mui/material";
import { useBoundStore } from "../../store/formEditorStore";
import { FormStep } from "../../store/formEditorStore.types";
import { paperSx } from "./StepItem.styles";

const StepItem = ({ step }: { step: FormStep }) => {
  const selected = useBoundStore((state) => state.selectedStep);
  const setSelectedStep = useBoundStore((state) => state.setSelectedStep);

  const stepId = step.id;
  const isSelected = selected === stepId;

  const handleSelectStep = (id: string) => {
    setSelectedStep(id);
  };
  return (
    <Paper onClick={() => handleSelectStep(stepId)} sx={paperSx(isSelected)}>
      {step.name}
    </Paper>
  );
};

export { StepItem };

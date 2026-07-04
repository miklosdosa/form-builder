import { Stack } from "@mui/material";
import { useBoundStore } from "../../store/formEditorStore";
import { AddStep } from "./AddStep";
import { Title } from "../../shared/components";
import { StepItem } from "./StepItem";

const FormStepsSection = () => {
  const steps = useBoundStore((state) => state.steps);

  return (
    <Stack>
      <Title main="Form steps" mainProps={{ variant: "h5", component: "h1" }} />
      <Stack direction="row" spacing={1}>
        {steps.map((step) => (
          <StepItem key={step.id} step={step} />
        ))}
        <AddStep />
      </Stack>
    </Stack>
  );
};

export { FormStepsSection };

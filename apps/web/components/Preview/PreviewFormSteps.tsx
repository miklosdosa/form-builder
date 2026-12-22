import { Stepper } from "@repo/ui";
import { FormStep } from "../../store/formEditorStore.types";

type PreviewFormStepsProps = {
  steps: FormStep[];
  activeStepId: string;
  completedCount: number;
};

const PreviewFormSteps = ({
  steps,
  activeStepId,
  completedCount,
}: PreviewFormStepsProps) => (
  <Stepper
    steps={steps}
    activeStepId={activeStepId}
    completedSteps={steps.slice(0, completedCount)}
  />
);

export { PreviewFormSteps };

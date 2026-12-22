"use client";
import { useState } from "react";
import { FieldValues } from "react-hook-form";
import { Stack } from "@mui/material";
import { useBoundStore } from "../../store/formEditorStore";
import { PreviewFormSteps } from "./PreviewFormSteps";
import { PreviewStep } from "./PreviewStep";

const Preview = () => {
  const steps = useBoundStore((state) => state.steps);
  // The preview has its own active step, the editor's selection is untouched
  const [activeIndex, setActiveIndex] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [values, setValues] = useState<Record<string, FieldValues>>({});

  const activeStep = steps[activeIndex];

  const handleStepSubmit = (data: FieldValues) => {
    // Grouped by step, because field names are unique only within a step
    const nextValues = { ...values, [activeStep.id]: data };
    setValues(nextValues);
    setCompletedCount(activeIndex + 1);

    if (activeIndex + 1 < steps.length) {
      setActiveIndex(activeIndex + 1);
    } else {
      alert(JSON.stringify(nextValues));
    }
  };

  return (
    <Stack spacing={4}>
      <PreviewFormSteps
        steps={steps}
        activeStepId={activeStep.id}
        completedCount={completedCount}
      />
      <PreviewStep
        key={activeStep.id}
        stepId={activeStep.id}
        onSubmit={handleStepSubmit}
      />
    </Stack>
  );
};

export { Preview };

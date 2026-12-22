import { FieldBlocksRenderer } from "../../shared/components/FieldBlocksRenderer";
import { useStoreFields } from "../../shared/hooks";

const PreviewFormContent = ({ stepId }: { stepId: string }) => {
  const { fields, displayRules, layoutDefinition } = useStoreFields(stepId);

  return (
    <FieldBlocksRenderer
      fields={fields}
      displayRules={displayRules}
      layoutDefinition={layoutDefinition}
    />
  );
};

export { PreviewFormContent };

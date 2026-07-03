import { FieldBlocksRenderer } from "../../shared/components/FieldBlocksRenderer";
import { useStoreFields } from "../../shared/hooks";
import { useBoundStore } from "../../store/formEditorStore";

const PreviewFormContent = () => {
  const { fields, displayRules } = useStoreFields();
  const layoutDefinition = useBoundStore(
    (state) => state.layouts[state.selectedStep],
  );
  const onLayoutUpdate = useBoundStore((state) => state.updateLayout);

  return (
    <FieldBlocksRenderer
      fields={fields}
      displayRules={displayRules}
      layoutDefinition={layoutDefinition}
      onLayoutUpdate={onLayoutUpdate}
    />
  );
};

export { PreviewFormContent };

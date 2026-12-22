import { FieldDefinition, FormDisplayRules } from "@repo/schemas-types";
import { FieldBlock } from "../FieldBlock";

type FieldBlockItemProps = {
  item: FieldDefinition;
  displayRules?: FormDisplayRules;
};

const FieldBlockItem = ({ item, displayRules }: FieldBlockItemProps) => (
  <FieldBlock definition={item} displayRules={displayRules?.[item.id]} />
);

export { FieldBlockItem };

import z from "zod";
import { ApplicationError } from "@/utils/applicationError";

const templateValuesSchema = z.object({
  template: z.object({
    startTag: z.string(),
    endTag: z.string(),
  }),
  values: z.object({}).catchall(z.string()),
});
export type TemplateValues = z.infer<typeof templateValuesSchema>;

export function parseTemplateValues(config: Object): TemplateValues {
  try {
    return templateValuesSchema.parse(config);
  } catch (e) {
    throw ApplicationError.fromError(e).annotate(
      "Could not parse values config",
    );
  }
}

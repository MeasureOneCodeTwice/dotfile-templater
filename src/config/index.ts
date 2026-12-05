import { loadJSONFile } from "@/utils/loadJSONFile";
import { ApplicationError } from "@/utils/applicationError";
import {
  parseArguments,
  argumentUsageMessage,
  type Arguments,
} from "./arguments";
import { parseTemplateValues, type TemplateValues } from "./templateValues";

export type Config = Arguments & TemplateValues;

export function parseConfig(): Config {
  const args: Arguments | { help: true } = parseArguments();
  if ("help" in args) {
    throw new ApplicationError(argumentUsageMessage, {
      ignoreAnnotations: true,
    });
  }

  let valuesConfigRaw;
  try {
    valuesConfigRaw = loadJSONFile(args.valuesFile);
  } catch (e) {
    throw ApplicationError.fromError(e).annotate(
      `Could not parse values file "${args.valuesFile}"`,
    );
  }
  const values: TemplateValues = parseTemplateValues(valuesConfigRaw);

  return { ...args, ...values };
}

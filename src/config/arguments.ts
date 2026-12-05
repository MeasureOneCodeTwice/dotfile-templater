import z from "zod";
import commandLineArgs, { type OptionDefinition } from "command-line-args";
import commandLineUsage from "command-line-usage";
import { file, directory } from "./zod/types";
import { defaultWithMessage } from "./zod/defaultWithMessage";

const argumentDefinitions: Array<OptionDefinition & { description?: string }> =
  [
    {
      name: "valuesFile",
      type: String,
      description:
        "The file containing the template value start and end tag (e.g. <value> and </value>) and the values to render the template with.",
    },
    {
      name: "templateDirectory",
      type: String,
      description: "The directory containing the template files",
    },
    {
      name: "outputDirectory",
      type: String,
      description: "The directory to copy the rendered template files to",
    },
    {
      name: "overwrite",
      type: Boolean,
      defaultValue: "false",
      description: "Overwrite existing files in `outputDirectory`",
    },
    {
      name: "help",
      type: Boolean,
      defaultValue: "false",
      description: "Show this message",
    },
  ];

export const argumentUsageMessage = commandLineUsage([
  {
    header: "Dotfile templater",
    content:
      "A templating program intended for use with linux configuration dotfiles.",
  },
  {
    header: "Options",
    optionList: argumentDefinitions,
  },
]);

const argumentsSchema = z.object({
  valuesFile: file.prefault(defaultWithMessage("valuesFile", "./values.json")),
  templateDirectory: directory.prefault(
    defaultWithMessage("templateDirectory", "./template/"),
  ),
  outputDirectory: directory.prefault(
    defaultWithMessage("outputDirectory", "./rendered/"),
  ),
  overwrite: z.stringbool(),
});
export type Arguments = z.infer<typeof argumentsSchema>;

export function parseArguments(): Arguments | { help: true } {
  const args = commandLineArgs(argumentDefinitions);

  // commandLineArgs returns either the string 'false'
  // or the boolean true...
  if (args.help !== "false") {
    return { help: true };
  }

  return argumentsSchema.parse(args);
}

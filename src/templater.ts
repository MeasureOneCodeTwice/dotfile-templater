import type { TemplateValues } from "@/config/templateValues";
import { ApplicationError } from "@/utils/applicationError";
export class Templater {
  #templateRegex: RegExp;
  #valueMap: Record<string, string>;
  constructor(config: TemplateValues) {
    this.#valueMap = config.values;
    this.#templateRegex = this.#createTemplateRegex(config.template);
  }

  #createTemplateRegex(tags: TemplateValues["template"]): RegExp {
    return new RegExp(`${tags.startTag}(.*?)${tags.endTag}`);
  }

  #substituteVariable(variable: string) {
    const value: string | undefined = this.#valueMap[variable.trim()];
    if (value !== undefined) {
      return value;
    } else {
      throw new ApplicationError(`Variable ${variable} not found.`);
    }
  }

  template(content: string) {
    return content.replaceAll(this.#templateRegex, (variable: string) =>
      this.#substituteVariable(variable),
    );
  }
}

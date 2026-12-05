export class ApplicationError extends Error {
  //for direct-to-user communication.
  //e.g. the --help message.
  #ignoreAnnotations: boolean;

  constructor(message: string, options?: { ignoreAnnotations: true }) {
    super(message);
    this.#ignoreAnnotations = !!options?.ignoreAnnotations;
  }

  static fromError(error: unknown): ApplicationError {
    if (error instanceof ApplicationError) return error;

    let errorMessage: string;
    if (error instanceof Error) errorMessage = error.message;
    else errorMessage = "unknown cause";

    return new ApplicationError(errorMessage);
  }

  annotate(annotation: string): this {
    if (!this.#ignoreAnnotations) {
      this.message = `${annotation}:\n ${this.message}`;
    }
    return this;
  }
}

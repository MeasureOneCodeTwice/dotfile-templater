export function defaultWithMessage<T>(name: string, defaultValue: T): () => T {
  return () => {
    console.log(`Defaulting ${name} to ${defaultValue}`);
    return defaultValue;
  };
}

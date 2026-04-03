export class AppError extends Error {
  public type: string;
  constructor(message: string, type: string = "general") {
    super(message);
    this.name = "AppError";
    this.type = type;
  }
}

export class ValidationError extends AppError {
  public fieldErrors: Record<string, string>;
  constructor(fieldErrors: Record<string, string>) {
    super("Validation failed", "validation");
    this.name = "ValidationError";
    this.fieldErrors = fieldErrors;
  }
}

export const handleError = (error: unknown) => {
  if (error instanceof ValidationError) {
    const messages = Object.values(error.fieldErrors).join("\n");
    alert(`Requirement:\n${messages}`);
    return;
  }

  if (error instanceof AppError) {
    alert(error.message);
    return;
  }

  if (error instanceof Error) {
    alert(`System Error: ${error.message}`);
    return;
  }

  alert("An unexpected error occurred");
};

export const validateFields = (fields: Record<string, any>, requiredList: string[]) => {
  const errors: Record<string, string> = {};

  requiredList.forEach((field) => {
    const val = fields[field];
    const isEmpty = val === undefined || val === null || (typeof val === "string" && !val.trim()) || (typeof val === "number" && isNaN(val));
    if (isEmpty) {
      errors[field] = `${field.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())} is required`;
    }
  });

  if (Object.keys(errors).length > 0) {
    throw new ValidationError(errors);
  }
};

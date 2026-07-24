import { useState } from "react";

export function useValidation() {
  const [validationError, setValidationError] = useState("");
  return [validationError, setValidationError];
}
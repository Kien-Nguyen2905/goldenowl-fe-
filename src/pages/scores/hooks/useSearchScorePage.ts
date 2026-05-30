import { useState } from "react";
import { useStudentScore } from "@/hooks/queries/score";
import {
  SBD_MIN_LENGTH,
  SBD_MAX_LENGTH,
  SBD_REGEX,
  SBD_ERRORS,
} from "@/constants/rules";

export const useSearchScorePage = () => {
  const [sbdInput, setSbdInput] = useState("");
  const [activeSbd, setActiveSbd] = useState("");
  const [validationError, setValidationError] = useState("");

  const { data, isLoading, isError, error } = useStudentScore(
    activeSbd,
    activeSbd !== "",
  );

  const handleValidate = (val: string) => {
    setSbdInput(val);
    if (!val) {
      setValidationError("");
      return;
    }
    if (!SBD_REGEX.test(val)) {
      setValidationError(SBD_ERRORS.ONLY_DIGITS);
    } else if (val.length < SBD_MIN_LENGTH || val.length > SBD_MAX_LENGTH) {
      setValidationError(SBD_ERRORS.INVALID_LENGTH);
    } else {
      setValidationError("");
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sbdInput) {
      setValidationError(SBD_ERRORS.REQUIRED);
      return;
    }
    if (validationError) return;

    setActiveSbd(sbdInput);
  };

  const handleReset = () => {
    setActiveSbd("");
    setSbdInput("");
    setValidationError("");
  };

  return {
    sbdInput,
    activeSbd,
    validationError,
    data,
    isLoading,
    isError,
    error,
    handleValidate,
    handleSearchSubmit,
    handleReset,
  };
};

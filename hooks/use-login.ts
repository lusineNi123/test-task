import { useState } from "react";
import { Alert } from "react-native";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  user?: {
    id: string;
    email: string;
    name: string;
  };
  token?: string;
}

export interface UseLoginReturn {
  login: (credentials: LoginCredentials) => Promise<LoginResponse>;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
}

export function useLogin(): UseLoginReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (
    credentials: LoginCredentials
  ): Promise<LoginResponse> => {
    setIsLoading(true);
    setError(null);

    try {
      {
        const response: LoginResponse = {
          success: true,
          message: "Login successful!",
        };
        Alert.alert("Success", "Welcome back! Login successful.", [
          { text: "OK" },
        ]);

        setIsLoading(false);
        return response;
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An unexpected error occurred";

      setError(errorMessage);
      Alert.alert("Error", errorMessage, [{ text: "OK" }]);

      setIsLoading(false);
      return {
        success: false,
        message: errorMessage,
      };
    }
  };

  const clearError = () => {
    setError(null);
  };

  return {
    login,
    isLoading,
    error,
    clearError,
  };
}

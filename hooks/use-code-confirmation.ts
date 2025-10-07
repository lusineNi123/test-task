import { useState } from 'react';
import { Alert } from 'react-native';

export interface CodeConfirmationResponse {
  success: boolean;
  message: string;
}

export interface UseCodeConfirmationReturn {
  code: string;
  setCode: (code: string) => void;
  verifyCode: (code: string) => Promise<CodeConfirmationResponse>;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
  resendCode: () => Promise<void>;
  isResending: boolean;
}

export function useCodeConfirmation(): UseCodeConfirmationReturn {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const verifyCode = async (inputCode: string): Promise<CodeConfirmationResponse> => {
    setIsLoading(true);
    setError(null);

    try {
       if (inputCode === '123456') {
        const response: CodeConfirmationResponse = {
          success: true,
          message: 'Code verified successfully!',
        };
        setIsLoading(false);
        return response;
      } else {
        const response: CodeConfirmationResponse = {
          success: false,
          message: 'Invalid code',
        };

        setError(response.message);
        Alert.alert('Error', response.message, [{ text: 'OK' }]);

        setIsLoading(false);
        return response;
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'An unexpected error occurred';
      
      setError(errorMessage);
      Alert.alert('Error', errorMessage, [{ text: 'OK' }]);

      setIsLoading(false);
      return {
        success: false,
        message: errorMessage,
      };
    }
  };

  const resendCode = async (): Promise<void> => {
    setIsResending(true);
    setError(null);

    try {

      Alert.alert(
        'Code Sent',
        'A new verification code has been sent to your email.',
        [{ text: 'OK' }]
      );

      setIsResending(false);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to resend code';
      
      setError(errorMessage);
      Alert.alert('Error', errorMessage, [{ text: 'OK' }]);

      setIsResending(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  return {
    code,
    setCode,
    verifyCode,
    isLoading,
    error,
    clearError,
    resendCode,
    isResending,
  };
}

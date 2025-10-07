import { colors as appColors } from "@/assets/colors";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Button } from "@/components/ui/button";
import { CodeInput } from "@/components/ui/code-input";
import { Colors } from "@/constants/theme";
import { useCodeConfirmation } from "@/hooks/use-code-confirmation";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from '@expo/vector-icons';
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

export default function CodeConfirmationScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const [countdown, setCountdown] = useState(10);
  const [showGetNewButton, setShowGetNewButton] = useState(false);
  
  const {
    code,
    setCode,
    verifyCode,
    isLoading,
    error,
    clearError,
    resendCode,
    isResending,
  } = useCodeConfirmation();

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setShowGetNewButton(true);
    }
  }, [countdown]);

  const handleCodeFulfill = async (verificationCode: string) => {
    clearError();
    const result = await verifyCode(verificationCode);
    
    if (result.success) {
      Alert.alert("Success", "Code verified successfully!", [{ text: "OK" }]);
     }
  };

  const handleResendCode = async () => {
    clearError();
    await resendCode();
    setCountdown(10);
    setShowGetNewButton(false);
  };

  const handleVerifyCode = async () => {
    if (code.length === 6) {
      clearError();
      const result = await verifyCode(code);

      if (result.success) {
        router.push("/");
      }
    }
  };

  return (
    <ThemedView style={styles.container}>
     
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <TouchableOpacity
          onPress={() => router.push("/")}
          style={{
            alignSelf: "flex-start",
            width: "100%",
            marginTop: 50
          }}
        >
          <Ionicons name="arrow-back" size={20} color={colors.icon} />
        </TouchableOpacity>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
         
          <View style={styles.form}>
            <ThemedText style={styles.title}>
              Two-Factor Authentication
            </ThemedText>
            <Text style={styles.subtitle}>
              Enter the 6-digit code from the Google Authenticator app
            </Text>
            
            {countdown > 0 && (
              <View style={styles.countdownContainer}>
                <Text style={styles.countdownText}>
                  Resend code in {countdown} seconds
                </Text>
              </View>
            )}
            <CodeInput
              value={code}
              onChangeText={setCode}
              onFulfill={handleCodeFulfill}
              disabled={isLoading}
              error={error ?? undefined}
            />
            <Button
              title="Continue"
              onPress={handleVerifyCode}
              loading={isLoading}
              disabled={isLoading || code.length !== 6 || !!error}
              fullWidth
              size="large"
            />

            {showGetNewButton && (
              <TouchableOpacity
                style={styles.getNewButton}
                onPress={handleResendCode}
                disabled={isResending || isLoading}>
                <ThemedText style={[styles.getNewText ]}>
                  {isResending ? "Sending..." : "Get New Code"}
                </ThemedText>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    marginTop: 50
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
  },
  form: {
    width: "100%",
    maxWidth: 400,
    alignItems: "center",
    gap: 16,
  },
  countdownContainer: {
    marginTop: 8,
    marginBottom: 8,
  },
  countdownText: {
    fontSize: 14,
    color: appColors.gray,
    textAlign: "center",
    fontWeight: "500",
  },
  getNewButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  getNewText: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    color: appColors.primary,
  },
  resendContainer: {
    marginTop: 24,
    paddingVertical: 8,
  },
  resendText: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  backContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 32,
    paddingVertical: 8,
  },
  backIcon: {
    marginRight: 8,
  },
  backText: {
    fontSize: 14,
    fontWeight: "500",
  },
});

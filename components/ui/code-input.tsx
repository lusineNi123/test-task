import { colors as appColors } from "@/assets/colors";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { useRef } from "react";
import { StyleSheet, Text, TextStyle, View, ViewStyle } from "react-native";
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";

export interface CodeInputProps {
  value: string;
  onChangeText: (text: string) => void;
  cellCount?: number;
  onFulfill?: (code: string) => void;
  disabled?: boolean;
  error?: string;
  containerStyle?: ViewStyle;
  cellStyle?: TextStyle;
  focusCellStyle?: TextStyle;
}

const CELL_COUNT = 6;

export function CodeInput({
  value,
  onChangeText,
  cellCount = CELL_COUNT,
  onFulfill,
  disabled = false,
  error,
  containerStyle,
  cellStyle,
  focusCellStyle,
}: CodeInputProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const ref = useRef(null);
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue: onChangeText,
  });

  useBlurOnFulfill({ value, cellCount });

  const handleChangeText = (text: string) => {
    onChangeText(text);
    if (text.length === cellCount && onFulfill) {
      onFulfill(text);
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <CodeField
        ref={ref}
        {...props}
        value={value}
        onChangeText={handleChangeText}
        cellCount={cellCount}
        rootStyle={styles.codeFieldRoot}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        editable={!disabled}
        renderCell={({ index, symbol, isFocused }) => (
          <Text
            key={index}
            style={[
              styles.cell,
                {
                  borderColor: error
                    ? appColors.borderError
                    : isFocused
                    ? colors.tint
                    : colors.icon + "40",
                  color: colors.text,
                },
              cellStyle,
              isFocused && [styles.focusCell, focusCellStyle],
              error && styles.errorCell,
            ]}
            onLayout={getCellOnLayoutHandler(index)}
          >
            {symbol || (isFocused ? <Cursor /> : null)}
          </Text>
        )}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
  },
  codeFieldRoot: {
    marginTop: 20,
  },
  cell: {
    width: 50,
    height: 55,
    lineHeight: 48,
    fontSize: 24,
    borderWidth: 2,
    borderRadius: 12,
    textAlign: "center",
    marginHorizontal: 4,
    fontWeight: "600",
    alignItems: "center",
    justifyContent: "center",
  },
  focusCell: {
    borderColor: appColors.borderFocus,
    borderWidth: 1,
  },
  errorCell: {
    borderColor: appColors.borderError,
    borderWidth: 1,
  },
  errorText: {
    color: appColors.error,
    fontSize: 14,
    marginTop: 6,
    paddingLeft: 5,
  },
});

import { useUserContext } from "@/context/UsersContext";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

interface InputProperties extends TextInputProps {
  label: string;
}

const darkModeStyles = StyleSheet.create({
  label: {
    color: "#FFF",
  },
  input: {
    color: "#FFF",
  },
});

const styles = StyleSheet.create({
  container: {
    width: "85%",
    marginVertical: 8,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  label: {
    fontSize: 14,
  },
  input: {
    fontSize: 14,
    width: "100%",
    height: 35,
    marginTop: 8,
    borderColor: "#CCC",
    borderWidth: 1,
    paddingLeft: 10,
  },
});

export function Input({ label, ...rest }: InputProperties) {
  const { themeMode } = useUserContext();

  return (
    <View style={styles.container}>
      <Text
        style={[styles.label, themeMode === "dark" ? darkModeStyles.label : {}]}
      >
        {label}
      </Text>
      <TextInput
        style={[styles.input, themeMode === "dark" ? darkModeStyles.label : {}]}
        {...rest}
      />
    </View>
  );
}

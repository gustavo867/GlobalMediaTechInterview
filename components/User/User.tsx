import { User as UserType } from "@/types";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useUserContext } from "@/context/UsersContext";
import { Ionicons } from "@expo/vector-icons";

interface UserProperties {
  user: UserType;
}

const darkModeStyles = StyleSheet.create({
  container: {
    borderColor: "#f5f5f5",
  },
  name: {
    color: "#FFF",
  },
  email: {
    color: "#FFF",
  },
});

const styles = StyleSheet.create({
  container: {
    borderColor: "#CCC",
    borderWidth: 1,
    width: "85%",
    padding: 8,
    alignSelf: "center",
    marginTop: 8,
  },
  name: {
    fontSize: 23,
    fontWeight: 500,
  },
  email: {
    fontSize: 16,
    fontWeight: 400,
  },
  ratingContainer: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});

export function User({ user }: UserProperties) {
  const { themeMode } = useUserContext();

  return (
    <View style={styles.container}>
      <View style={styles.rowBetween}>
        <Text
          style={[styles.name, themeMode === "dark" ? darkModeStyles.name : {}]}
        >
          {user.name}
        </Text>
        <TouchableOpacity hitSlop={20}>
          <Ionicons
            name="pencil"
            size={20}
            color={themeMode === "dark" ? "#FFFF" : "#000"}
          />
        </TouchableOpacity>
      </View>
      <Text
        style={[styles.email, themeMode === "dark" ? darkModeStyles.email : {}]}
      >
        {user.email}
      </Text>
      <View style={styles.ratingContainer}>
        {Array(user.rating)
          .fill(null)
          .map((_, index) => (
            <Ionicons
              name="star"
              key={index}
              size={14}
              color={themeMode === "dark" ? "#FFFF" : "#d5d83acc"}
            />
          ))}
      </View>
    </View>
  );
}

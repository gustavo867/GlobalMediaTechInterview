import { User } from "@/components/User/User";
import { useUserContext } from "@/context/UsersContext";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";

const styles = StyleSheet.create({
  iconsContainer: {
    marginTop: 10,
    width: "100%",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingRight: 30,
    flexDirection: "row",
  },
  toggleThemeModeIcon: {
    marginRight: 8,
  },
});

export default function Users() {
  const navigation = useNavigation();

  const { users, themeMode, toggleThemeMode } = useUserContext();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: themeMode === "dark" ? "#000000da" : "#F5f5f5",
      }}
    >
      <View style={styles.iconsContainer}>
        <TouchableOpacity
          onPress={toggleThemeMode}
          style={styles.toggleThemeModeIcon}
        >
          <Ionicons
            name={themeMode === "light" ? "moon" : "sunny"}
            size={20}
            color={themeMode === "light" ? "#604adc" : "yellow"}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("createUser")}>
          <Ionicons
            name="add-circle"
            size={30}
            color={themeMode === "light" ? "#000" : "#FFF"}
          />
        </TouchableOpacity>
      </View>

      <FlatList
        style={{
          flex: 1,
        }}
        data={users}
        keyExtractor={(user) => String(user.id)}
        renderItem={({ item }) => <User user={item} />}
      />
    </View>
  );
}

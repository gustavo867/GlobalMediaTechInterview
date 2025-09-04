import { Input } from "@/components/Input/Input";
import { useUserContext } from "@/context/UsersContext";
import { User } from "@/types";
import { useNavigation } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type UserToCreate = Omit<User, "id" | "updatedAt">;

const darkModeStyles = StyleSheet.create({
  ratingLabel: {
    color: "#FFF",
  },
});

const styles = StyleSheet.create({
  ratingContainer: {
    marginTop: 14,
    width: "85%",
    alignItems: "flex-start",
    justifyContent: "center",
    flexDirection: "column",
  },
  ratingsContainer: {
    marginTop: 15,
    flexDirection: "row",
  },
  ratingText: {
    fontSize: 20,
    marginHorizontal: 4,
    color: "gold",
  },
  ratingLabel: {
    fontSize: 14,
  },
  buttonContainer: {
    width: "85%",
    height: 50,
    borderRadius: 8,
    backgroundColor: "blue",
    alignItems: "center",
    justifyContent: "center",

    marginTop: 20,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 20,
  },
});

const userRatings = [1, 2, 3, 4, 5];

export default function CreateUser() {
  const { goBack } = useNavigation();

  const { createUser, themeMode } = useUserContext();

  const [user, setUser] = useState<UserToCreate>({
    email: "",
    name: "",
    rating: 5,
  });

  const setUserProperty = useCallback(
    (key: keyof UserToCreate, value: string | number) => {
      setUser((oldUser) => ({
        ...oldUser,
        [key]: value,
      }));
    },
    []
  );

  function handleSubmit() {
    createUser(user);

    goBack();
  }

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: themeMode === "dark" ? "#000000da" : "#F5f5f5",
      }}
    >
      <Input
        label="Name"
        autoFocus
        value={user.name}
        onChangeText={(text) => setUserProperty("name", text)}
      />

      <Input
        label="Email"
        value={user.email}
        onChangeText={(text) => setUserProperty("email", text)}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        onSubmitEditing={handleSubmit}
      />

      <View style={styles.ratingContainer}>
        <Text
          style={[
            styles.ratingLabel,
            themeMode === "dark" ? darkModeStyles.ratingLabel : {},
          ]}
        >
          Choose user rating
        </Text>
        <View style={styles.ratingsContainer}>
          {userRatings.map((userRating) => (
            <TouchableOpacity
              key={userRating}
              onPress={() => setUserProperty("rating", userRating)}
            >
              <Text
                style={[
                  styles.ratingText,
                  {
                    opacity: user.rating === userRating ? 1 : 0.4,
                  },
                ]}
              >
                {userRating}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.buttonContainer} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Create</Text>
      </TouchableOpacity>
    </View>
  );
}

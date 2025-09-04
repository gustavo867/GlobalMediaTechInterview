import { ThemeModes, User } from "@/types";
import { useAsyncStorage } from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

interface UpdateUserProperties {
  id: number;
  userToUpdate: Omit<User, "id">;
}

export interface IUserContext {
  users: User[];

  createUser(user: Omit<User, "id">): Promise<void>;
  updateUser(input: UpdateUserProperties): Promise<void>;

  themeMode: ThemeModes;

  toggleThemeMode(): void;
}

const USERS_STORAGE_KEY = "@users";

const UserContext = createContext({} as IUserContext);

export function UsersContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [themeMode, setThemeMode] = useState<ThemeModes>("light");

  const usersStorage = useAsyncStorage(USERS_STORAGE_KEY);

  const [users, setUsers] = useState<User[]>([]);

  async function getUsersFromStorage() {
    const users = await usersStorage.getItem();

    console.log("users", users);

    if (!users) return;

    const parsedUsers = JSON.parse(users) as User[];

    setUsers(parsedUsers);
  }

  async function syncUsersToStorage(users: User[]) {
    await usersStorage.setItem(JSON.stringify(users));
  }

  async function createUser(user: Omit<User, "id">) {
    const newUsersArray = users.concat({
      ...user,
      id: (users[users.length - 1]?.id ?? 0) + 1,
    });

    setUsers(newUsersArray);

    await syncUsersToStorage(newUsersArray);
  }

  async function updateUser({ id, userToUpdate }: UpdateUserProperties) {
    const newUsersArray = users.map((user) =>
      user.id === id
        ? {
            ...user,
            ...userToUpdate,
          }
        : user
    );

    setUsers(newUsersArray);

    await syncUsersToStorage(newUsersArray);
  }

  const usersSorted = useMemo(
    () => users.sort((a, b) => (a.id > b.id ? -1 : 0)),
    [users]
  );

  function toggleThemeMode() {
    setThemeMode((s) => (s === "dark" ? "light" : "dark"));
  }

  useEffect(() => {
    getUsersFromStorage();
  }, []);

  const valuesProvider: IUserContext = {
    createUser,
    updateUser,
    users: usersSorted,
    themeMode,
    toggleThemeMode,
  };

  return (
    <UserContext.Provider value={valuesProvider}>
      {children}
    </UserContext.Provider>
  );
}

export function useUserContext() {
  const userContext = useContext(UserContext);

  return userContext;
}

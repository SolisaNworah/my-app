import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
     <SafeAreaProvider>

    <SQLiteProvider
      databaseName="farm_info.db"
      onInit={async (db) => {
        await db.execAsync(
          `CREATE TABLE IF NOT EXISTS farms (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            farm_name TEXT NOT NULL,
            crop_type TEXT NOT NULL,
            fertilizer_used TEXT NOT NULL
          );
          PRAGMA journal_mode = WAL;`,
        );
      }}
      options={{ useNewConnection: false }}
    >
      <Tabs screenOptions={{}}>
        <Tabs.Screen
          name="index"
          options={{
            title: "",
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Ionicons
                name={focused ? "home" : "home-outline"}
                size={24}
                color={focused ? "#433" : "#a8a8a8ff"}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="display"
          options={{
            title: "",
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Ionicons
                name={focused ? "book" : "book-outline"}
                size={24}
                color={focused ? "#433" : "#a8a8a8ff"}
              />
            ),
          }}
        />
      </Tabs>
    </SQLiteProvider>
         </SafeAreaProvider>

  );
}

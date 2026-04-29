import { Stack } from 'expo-router';

/**
 * The RootLayout defines the navigation structure of your app.
 * By using <Stack>, we allow screens to slide in and out.
 */
export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007AFF', // RailBuddy Brand Color
        },
        headerTintColor: '#fff', // White text for the header
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      {/* The 'index' screen is the first thing the user sees. 
          We give it a clear title here.
      */}
      <Stack.Screen name="index" options={{ title: 'RailBuddy Home' }} />
    </Stack>
  );
}
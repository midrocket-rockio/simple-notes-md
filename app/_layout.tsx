import React from 'react';
import { Tabs } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { View, StyleSheet } from 'react-native';
import { AdMobBanner, TestIds } from '@react-native-admob/admob';
import { StatusBar } from 'expo-status-bar';

SplashScreen.preventAutoHideAsync();

const BANNER_AD_UNIT_ID = __DEV__
  ? TestIds.BANNER
  : 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({});

  React.useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.container}>
        <StatusBar style="dark" />
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#f59e0b',
            tabBarInactiveTintColor: '#a8a29e',
            tabBarStyle: {
              borderTopWidth: 1,
              borderTopColor: '#e7e5e4',
              paddingBottom: 6,
              paddingTop: 6,
              height: 60,
            },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: 'Notas',
              tabBarIcon: ({ color }) => <TabIcon name="📝" color={color} />,
            }}
          />
          <Tabs.Screen
            name="favorites"
            options={{
              title: 'Favoritos',
              tabBarIcon: ({ color }) => <TabIcon name="⭐" color={color} />,
            }}
          />
          <Tabs.Screen
            name="settings"
            options={{
              title: 'Ajustes',
              tabBarIcon: ({ color }) => <TabIcon name="⚙️" color={color} />,
            }}
          />
        </Tabs>
        <View style={styles.adContainer}>
          <AdMobBanner adUnitID={BANNER_AD_UNIT_ID} testAdMode={__DEV__} size="banner" />
        </View>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

function TabIcon({ name, color }: { name: string; color: string }) {
  return <React.Text>{name}</React.Text>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  adContainer: {
    alignItems: 'center',
    paddingVertical: 4,
    backgroundColor: '#fafaf9',
  },
});

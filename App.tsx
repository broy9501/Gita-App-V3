import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import HomeScreen from './screens/Home';
import VerseListScreen from './screens/VerseList';
import FavVersesScreen from './screens/FavVerses';
import AskKrishnaScreen from './screens/AskKrishna';
import VerseDetailsScreen from './screens/VerseDetails';



const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();


const Tabs = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{
        tabBarStyle: styles.tabBar,
        headerShown: false
      }}>
        <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: () => <FontAwesome name="home" size={20} />, tabBarItemStyle: [styles.tabScreen, { right: 0 }] }} />
        <Tab.Screen name="Verses" component={VerseStack} options={{ tabBarIcon: () => <FontAwesome name="book" size={20} />, tabBarItemStyle: [styles.tabScreen, { right: 15 }]}} />
        <Tab.Screen name="Favourite Verses" component={FavVersesScreen} options={{ tabBarIcon: () => <FontAwesome name="star" size={20} />, tabBarItemStyle: [styles.tabScreen, { right: 15 }]}} />
        <Tab.Screen name="Ask Krishna" component={AskKrishnaScreen} options={{ tabBarIcon: () => <FontAwesome name="question" size={20} />, tabBarItemStyle: [styles.tabScreen, { right: 10 }]}} />
        {/* <Tab.Screen name="Favourites" component={VerseListFavsScreen} /> */}
      </Tab.Navigator>
    </NavigationContainer>
  );
}

function VerseStack() {
    return (
      <Stack.Navigator>
        <Stack.Screen name="VerseList" component={VerseListScreen} options={{ headerShown: false }} />
        <Stack.Screen name="VerseDetails" component={VerseDetailsScreen} />
      </Stack.Navigator>
    );
  }



const styles = StyleSheet.create({
  tabBar: {
    position: 'relative',
    bottom: 30,
    marginHorizontal: 20,
    right: 20,
    left: 20,
    borderTopWidth: 0,
    borderRadius: 40,
    shadowColor: "#000",
    shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  tabScreen: {
    marginTop: 10,
    position: 'relative'
  }
})


export default Tabs;
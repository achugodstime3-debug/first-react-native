import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/HomeScreen'
import Register  from  './src/Register'
import Login     from  './src/Login'
import Mainpage  from  './src/Mainpage'


const App = () => {

const Stack = createNativeStackNavigator();

 return (
    <Stack.Navigator
    screenOptions={{
        headerShown:false
    }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="Mainpage" component={Mainpage}/>
    </Stack.Navigator>
  );
}

export default App

const styles = StyleSheet.create({})
import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

// Navigation

import {NavigationContainer} from '@react-navigation/native'
import {createNativeStackNavigator} from '@react-navigation/native-stack'

//Screens
import { About, Details, Home } from './app/screens/index'

export type RootStackParamList ={
  Home:undefined;
  Details:{productId:string};
  About:undefined

}
const stack = createNativeStackNavigator<RootStackParamList>()

const App = () => {
  return (
    <NavigationContainer>
      <stack.Navigator initialRouteName='Home'>
      <stack.Screen
      name='Home'
      component={Home}
      options={{
        title:'Trending products (Home)',
      }}
      />
      <stack.Screen
      name='Details'
      component={Details}
      options={{
        title:'Products Details (Details)',
      }}
      />
      <stack.Screen
      name='About'
      component={About}
      options={{
        title:'About products (About)',
      }}
      />
      
      </stack.Navigator>
    </NavigationContainer>
  )
}

export default App
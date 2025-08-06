import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../../App'
import { Button } from 'react-native'
import { styles } from '../constants/index'



type Homeprops = NativeStackScreenProps<RootStackParamList,'Home'>
const Home = ({navigation}:Homeprops) => {
  return (
    <View style={styles.container}>
      <Text style = {styles.smallText}> You are at Home Screen</Text>
      <Button
      title='Go to details'
      // onPress={
      // ()=>navigation.navigate("Details",{
      //   productId:'86'
      // })
      // }

      // onPress={()=>navigation.navigate('Details')}

      onPress={()=>navigation.push('Details',{
        productId:'86'
      })}
      />
      <Button
      title='Go to About'
      onPress={()=>navigation.push('About')}
      />
    </View>
  )
}

export default Home


import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../../App'

import { useNavigation } from '@react-navigation/native'
import {NativeStackNavigationProp} from '@react-navigation/native-stack'
import { styles } from '../constants/index'

type Aboutprops = NativeStackScreenProps<RootStackParamList,'About'>
const About = ({route}:Aboutprops) => {
   
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  return (
    <View style={styles.container}>
          <Text style={styles.smallText}>You are at About page</Text>
          <Button
          title='Go back to first screen'
          onPress={()=>navigation.popToTop()
          }/>
         
        </View>
  )
}

export default About


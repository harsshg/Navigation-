import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../../App'
import { Button } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import {NativeStackNavigationProp} from '@react-navigation/native-stack'
import { styles } from '../constants/index'

type Detailsprops = NativeStackScreenProps<RootStackParamList,'Details'>

const Details = ({route}:Detailsprops) => {
  const {productId} = route.params
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  return (
    <View style={styles.container}>
      <Text style={styles.smallText}>You are at Details page:{productId}</Text>
      <Button
      title='Go back to first screen'
      // onPress={()=>navigation.navigate('Home')
      //  onPress={()=>navigation.goBack()
      onPress={()=>navigation.popToTop()
      }/>
      <Button
      title='Go back to About Page'
      onPress={()=>navigation.push('About')
      }/>
    </View>
  )
}

export default Details


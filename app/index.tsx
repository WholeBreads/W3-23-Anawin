import { View, Text ,Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'

export default function App() {

    const router = useRouter()

  return (
    <View>
      <Text>index</Text>
      <Button title='หน้าคำนวณความเร็ว' onPress={() => router.navigate("/Cal")}/>
    </View>
  )
}
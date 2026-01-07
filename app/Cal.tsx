import { View, Text ,Button , TextInput} from 'react-native'
import React from 'react'
import { router, useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Cal() {

    const router = useRouter()
    const [length, setSide] = useState(0)
    const [time, setArea] = useState(0)

    function CalSquare() {
        var result = length / time
        setArea(result)
    }

  return (
    <View>
      <Text>คำนวณความเร็ว</Text>
      <Text>ระยะทาง : , เวลา  :</Text>
      <TextInput
        style={{borderWidth: 1}}
        placeholder='กรอกค่าระยะทางและเวลา'
        value={length.toString()}
        onChangeText={(e) => setSide(Number(e))}
      />
      <Button title='คำนวณ' onPress={() => router.navigate("/")}/>
      <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
    </View>
  )
}
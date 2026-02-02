import { View, Text ,Button , TextInput} from 'react-native'
import React from 'react'
import { router, useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Cal() {
  const [input, setInput] = useState('')
  const [speed, setSpeed] = useState<number | null>(null)

  const calculateSpeed = () => {
    const [distance, time] = input.trim().split(/\s+/).map(Number)
    setSpeed(distance / time)
  }

  return (
    <View style={{ padding: 20 }}>
      <Text>คำนวณความเร็ว</Text>
      <TextInput
        style={{ borderWidth: 1, marginVertical: 10, padding: 5 }}
        placeholder="เช่น 100 2"
        value={input}
        onChangeText={setInput}
      />
      <Button title="คำนวณ" onPress={calculateSpeed} />
      {speed !== null && (
        <Text>ความเร็ว = {speed} km/h</Text>
      )}

      <Button
        title="กลับไปหน้าแรก"
        onPress={() => router.push('/')}
        color="red"
      />
    </View>
  )
}
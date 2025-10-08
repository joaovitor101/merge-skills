import {Stack} from 'expo-router'
export default function Tablayout(){
  return(
    <Stack>
      <Stack.Screen name = "index" options={{headerShown: false}} />
      <Stack.Screen name = "Profile" options={{headerShown: false}}/>
    </Stack>
  )
}
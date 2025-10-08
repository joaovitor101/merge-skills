import Button from "@/components/Button";
import { StyleSheet, Text, View, } from "react-native";
import { router } from "expo-router";



export default function HomeScreen(){
  return(
    <>
      <View style = {styles.container}>
        <Text style = {styles.title}>Home</Text>
      </View>
      <View style = {styles.footer}>
        <Button title = "Pular" variant="secondary"
        onPress={() => router.replace('/onboarding')}
        />
        
      </View>
    </>
  )
}

const styles = StyleSheet.create({   
  container:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: "#fff",
    padding: 20,
    gap: 16,
  },
  title:{
    fontWeight: 'bold',
    fontSize:24
  },
  footer:{
    width: '100%',
    gap: 12,
    paddingBottom: 40
  }
})
import Button from "@/components/Button";
import { StyleSheet, Text, View, } from "react-native";

export default function ProfileScreen(){
  return(
    <>
      <View style = {styles.container}>
        <Text style = {styles.title}>Home</Text>
      </View>
      <View style = {styles.footer}>
        <Button title = "Pular" variant="secondary"/>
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
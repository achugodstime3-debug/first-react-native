import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

const Register = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.Container}>
      <View style={styles.Secondcontainer}>
        <Text style={styles.WelcomeText}>Welcome onborde!</Text>
      <Text>Let help you meet your task</Text>
      </View>
      <View style={styles.firstView}>
      <TextInput
        style={styles.TextInput}
        placeholder='Enter your full name'
        placeholderTextColor={"black"}
        />
        
        <TextInput
        style={styles.TextInput}
        placeholder='Enter your email'
        placeholderTextColor={"black"}
        />

        <TextInput
        style={styles.TextInput}
        placeholder='Enter your password'
        placeholderTextColor={"black"}
        />

        <TextInput
        style={styles.TextInput}
        placeholder='Confirm your password'
        placeholderTextColor={"black"}
        />
      </View>
      <View>
        <Pressable style={styles.Pressable}
          onPress={()=>{
          navigation.navigate("Mainpage")
          }}>
          <Text style={styles.Register}>Register</Text>
        </Pressable>
      </View>
      <View style={styles.thirdView}>
        <Text>Already have an account?</Text>
      <Pressable 
      onPress={()=>{
        navigation.navigate("Login")
      }}>
        <Text style={styles.siginText}>sign in</Text>
      </Pressable>
      </View>
    </View>
  )
}

export default Register

const styles = StyleSheet.create({
  Container:{
    flex:1,
  
  },
  Secondcontainer:{
    justifyContent:'center',
    alignItems:'center',
    marginTop:"50%"
  },
  WelcomeText:{
    fontSize:20, 
    fontWeight:'bold',
    marginBottom:20
  },
  firstView:{
    justifyContent:'center',
    backgroundColor:"#eeeeeeff",
    padding:20
    
  },
  TextInput:{
    borderWidth:1,
    borderColor:"#fff",
    color:"#fff",
    padding:20,
    borderRadius:10,
    width:"90%"
  },
  Pressable:{
    backgroundColor:'#f36047',
    width:"90%",
    padding:20,
    marginLeft:"5%"
  },
  Register:{
    fontSize:25,
    fontWeight:'bold',
    paddingLeft:"35%"

  },
  thirdView:{
    flexDirection:'row',
    padding:30,
    justifyContent:'center'
  },
  siginText:{
    color:'#f36047',
    marginLeft:'10%',
    fontWeight:'bold'
  }
})
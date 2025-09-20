import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { useNavigation} from '@react-navigation/native'

const Login = () => {
    const navigation = useNavigation();
  return (
    <View  style={styles.Container}>
        <View style={styles.secondContainer}>
            <Image
            source={require("../assets/images/signin.png")}
            style={{width:350, height:350}}/>
          <Text style={styles.welcomeText}>Welcome back!</Text>
          <Text>Let's help you meet your task</Text>  
        </View>
        <View style={styles.SecondView}>
            <TextInput
            style={styles.TextInput}
            placeholder='Enter your full name'
            placeholderTextColor={"black"}
            />
            <TextInput
            style={styles.TextInput}
            placeholder='Enter your full name'
            placeholderTextColor={"black"}
            />
        </View>
        <View>
         <Pressable style={styles.Pressable}
            onPress={()=>{
            navigation.navigate("Mainpage")
            }}>
            <Text style={styles.loginText}>Login</Text>
         </Pressable>
        </View>
        <View style={styles.lastView}>
            <Text>Don't have an account?</Text>
            <Pressable
            onPress={()=>{
                navigation.navigate("Register")
            }}>
                <Text style={styles.SignupText}>Sign up</Text>
            </Pressable>
        </View>
    </View>
  )
}

export default Login

const styles = StyleSheet.create({
    Container:{
        flex:1,
        backgroundColor:'white'
    },
    secondContainer:{
        justifyContent:'center',
        alignItems:'center',
        marginTop:"25%"
    },
    welcomeText:{
        fontSize:20,
        fontWeight:'bold'
    },
    SecondView:{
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
    loginText:{
        fontSize:20,
        fontWeight:'bold',
        marginLeft:"40%"
    },
    lastView:{
        flexDirection:'row',
        padding:30,
        justifyContent:'center'
    },
    SignupText:{
        color:'#f36047',
        marginLeft:'10%',
        fontWeight:'bold'
    }


})
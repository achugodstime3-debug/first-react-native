import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

const HomeScreen = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.Container}>
      <View style={styles.Secondcontainer}>
        <Image
        source={require("../assets/images/login.png")}
        style={{width:400, height:400,}}/>
       <Text style={styles.Getdone}>Get things done with TOdo</Text>
       <Text>this is a startup note</Text>
       <Text>Get staet with signing up ur details</Text>
      </View>
      <View style={styles.firstView}>
        <Pressable style={styles.Pressable}
        onPress={()=>{
          navigation.navigate("Login")
        }}>
          <Text style={styles.Started}>Get Started</Text>
        </Pressable>
      </View>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  Container:{
    flex:1
  },
  Secondcontainer:{
    justifyContent:'center',
    alignItems:'center',
    marginTop:"20%"
  },
  Getdone:{
    fontSize:20,
    fontWeight:'bold',
    marginTop:15,
    marginBottom:20
  },
  firstView:{
    justifyContent:'center',
    alignItems:'center',
    marginTop:"20%"
  },
  Started:{
    fontSize:25,
    fontWeight:'bold',
    paddingLeft:"30%"
  },
  Pressable:{
    backgroundColor:'#f36047',
    width:"90%",
  
    padding:20
  }
  
})
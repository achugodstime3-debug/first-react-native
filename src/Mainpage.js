import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import  { useNavigation } from  '@react-navigation/native'

const Mainpage = () => {
    const navigation = useNavigation();
  return (
    <View style={styles.container}>

        <View style={styles.Secondcontainer}>
        <Text style={styles.welcomeText}>Welcome Oliver Obun</Text>
        <Text style={styles.greeting}>Good afternoon</Text>
         <Image
        source={require('../assets/images/clock.png')}
        style={{width:300, height:300}}/>
        </View>
        <Text style={styles.TaskText}>Task List</Text>
        <View style={styles.lastView}>
            <Text style={styles.dailyTask}>Daily Task</Text>
            <Text style={styles.Activities}>Learn programming by 12am</Text>
            <Text style={styles.Activities}>Learn how to cook by 1pm</Text>
            <Text style={styles.Activities}>Pick up the kids by 2pm</Text>
            <Text style={styles.Activities}>Have lounch 3pm</Text>
            <Text style={styles.Activities}>Go visit mum by 4pm</Text>
        </View>
    </View>
  )
}

export default Mainpage

const styles = StyleSheet.create({
    container:{
        flx:1,
        backgroundColor:'white'
    },
    Secondcontainer:{
        justifyContent:'center',
        alignItems:'center',
        marginTop:"20%"
    },
    welcomeText:{
        fontSize:20
    },
    greeting:{
        color:'black',
        alignSelf:'flex-end',
        marginTop:'10'
    },
    TaskText:{
        fontSize:20,
        fontWeight:'bold',
        paddingLeft:10,
        marginTop:"10%"
    },
    lastView:{
        marginTop:"15%",
        borderWidth:3,
        padding:10,
        borderRadius:20,
    },
    dailyTask:{
        fontSize:15,
        // fontWeight:'bold',
        margin:7
    },
    Activities:{
        paddingLeft:15
    }
})
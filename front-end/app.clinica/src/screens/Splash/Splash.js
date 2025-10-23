import React,{useEffect} from "react";
import { View,Text,Image,StyleSheet } from "react-native";

//Carregando a imagem do splash
const logo = require('../../assets/splash.png');
//Introduzindo o componente Splash
const Splash = ({navigation}) => {
    useEffect (() => {
       setTimeout(() => {
        navigation.replace('menu');}, 3000);
        
       }, [nome]);
    };



   const styles = StyleSheet.create({   
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ffffff',
    },
    title: {
        textAlign: 'center',
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333333',
        marginTop: 20,
    },
    logo: {    width: '70%',
        height: '70%',
        resizeMode: "contain"
    }
   })
export default Splash;
  
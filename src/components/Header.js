import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AntDesign from '@expo/vector-icons/AntDesign';

const Header = ({ title, deleteFilm }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => {
          navigation.goBack();
        }}>
        <Image style={{height: 54, width: 54}} source={require('../../assets/back.png')} />
     </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
      {deleteFilm ?
        <TouchableOpacity onPress={() => {
            deleteFilm();
            navigation.goBack();
          }}>
          <Image style={{height: 54, width: 54}} source={require('../../assets/delete.png')} />
      </TouchableOpacity>
      :
        <View style={{paddingHorizontal: 10}}></View>
      }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    marginBottom: -20,
  },
  backButton: {

  },
  favoriteButton: {
    position: 'absolute',
    right: 20,
    padding: 10,
  },
  title: { 
    fontSize: 26, 
    fontWeight: 'bold',
    color: '#fff',
    marginRight: 20,
  },
  favoriteIcon: { 
    resizeMode: 'cover', 
},
});

export default Header;

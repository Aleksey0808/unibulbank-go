import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Header from '../components/Header';
import colors from '../helpers/colors';
import { useMovies } from '../context/MovieContext';

const SettingsScreen = ({navigation}) => {
  const { clearAllDate } = useMovies();
  const [deleteData, setDeleteData] = useState(false);

  const handleDelete = () => {
    clearAllDate();
    setDeleteData(true);
  };

  useEffect(() => {
      const timer = setTimeout(() => {
       setDeleteData(false);
      }, 2000);
  
      return () => clearTimeout(timer);
    }, [deleteData]);

  const handleTermsPress = () => {
      Linking.openURL('https://buyworld.digital/takesearch-policy');
    };

  return (
    <LinearGradient style={{ flex: 1 }} colors={[colors.gradiend1, colors.gradiend2]}>
      <SafeAreaView style={styles.container}>
        <Header title={'Settings'} />
          <View style={styles.wrapperPolicy}>
            <TouchableOpacity style={styles.policyButton} onPress={handleTermsPress}>
              <Text style={styles.privacy}>Privacy policy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.policyButton} onPress={() => {
              handleDelete();
            }}>
              <Text style={styles.privacy}>Clear All Date</Text>
            </TouchableOpacity>
            {deleteData &&
              <Text style={styles.deleteText}>Your data has been deleted</Text>
            }
          </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 20,
    // alignItems: 'center'
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  image: {
    height: 60,
    width: 60,
  },
  text: {
    fontSize: 28,
    color: '#ffffffff',
  },
  deleteText: {
    marginTop: 20,
    fontSize: 18,
    color: '#bebebeff',
  },
  wrapperPolicy: {
    width: '100%',
     alignItems: 'center',
     marginTop: 120,
     gap: 20,
  },
  policyButton: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#fff',
    width: 200,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center'
  },
  privacy: { 
    color: '#fff', 
    textAlign: 'center',
    fontSize: 22,
    },
});

export default SettingsScreen;


import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
  ActivityIndicator
} from 'react-native';
import * as Updates from "expo-updates";
import * as Progress from 'react-native-progress';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../helpers/colors';

const PreviewScreen = ({ navigation }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) {
          clearInterval(interval); 
          return 1;
        }
        return prev + 0.1; 
      });
    }, 550);

    return () => clearInterval(interval); 
  }, []);
  
  async function updatetext() {
    const res = await Updates.checkForUpdateAsync();
    if (res.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  }

  useEffect(() => {
    updatetext();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
        <LinearGradient
          style={styles.backgroundImg}
          colors={[colors.gradiend1, colors.gradiend2, colors.gradiend2, colors.gradiend1,]}
          start={{ x: 1, y: 0 }}   
          end={{ x: 0, y: 0 }}
        >
          <View style={styles.imageWrapper}>
            <Image style={styles.image} source={require('../../assets/preview/img1.png')} />
            <Image style={styles.image} source={require('../../assets/preview/img2.png')} />
            <Image style={styles.image} source={require('../../assets/preview/img3.png')} />
            <Image style={styles.image} source={require('../../assets/preview/img4.png')} />
          </View>
            <View style={styles.progressContainer}>
              <Progress.Bar
                progress={progress}
                width={140}
                height={10}
                color="#ffffffff"
                unfilledColor={colors.progress}
                borderWidth={1}
                borderColor="#000000ff"
                borderRadius={10}
                animated={true}
              />
            </View>
          </LinearGradient>
    );
  };
  
  export default PreviewScreen;
  
  const styles = StyleSheet.create({
    backgroundImg: { 
      flex: 1, 
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    imageWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 300,
    },
    image: {

    },
    progressContainer: { 
      alignItems: 'center', 
      marginBottom: 80, 
      marginRight: 20 
    },
  });
  
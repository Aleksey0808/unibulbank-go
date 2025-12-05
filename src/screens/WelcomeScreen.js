import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../helpers/colors';

const WelcomeScreen = ({ navigation }) => {
  const [step, setStep] = useState(0);

  const stepsData = [
    {
      title: 'Welcome to CineVerse',
      image: require('../../assets/welcome/cinema1.png'),
      text: 'Your personal movie universe. Watch, collect, discover masterpieces — anytime, anywhere.',
    },
    {
      title: 'Your Movie Collection Forever',
      image: require('../../assets/welcome/cinema2.png'),
      text: 'Every film you watch stays with you. Ratings, notes, favorite scenes — all saved, even offline.',
    },
    {
      title: 'Create Your Own Playlists',
      image: require('../../assets/welcome/cinema3.png'),
      text: 'Build lists by mood, genre, or director. Share with friends. This is your cinema — your rules.',
    },
  ];

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep(prev => prev + 1);
    } else {
      navigation.replace('Home');
    }
  };

  return (
     <LinearGradient
          style={styles.backgroundImg}
          colors={[colors.gradiend1, colors.gradiend2, colors.gradiend2, colors.gradiend1,]}
          start={{ x: 1, y: 0 }}   
          end={{ x: 0, y: 0 }}
        >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <Text style={styles.stepTitle}>{stepsData[step].title}</Text>

        <Image source={stepsData[step].image} style={styles.stepImage} />

        <Text style={styles.stepText}>{stepsData[step].text}</Text>

        <View style={styles.dotsContainer}>
          {stepsData.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, step === index && styles.activeDot]}
            />
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.startButton} onPress={handleNext}>
        <Text style={styles.startButtonText}>
          {step === stepsData.length - 1 ? 'Start Watching' : 'Next'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.skipButton}
        onPress={() => navigation.replace('Home')}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  stepTitle: {
    fontSize: 36,
    color: '#fff',
    textAlign: 'center',
    marginTop: 50,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  stepImage: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
    marginVertical: 40,
  },
  stepText: {
    fontSize: 22,
    color: '#e0d4ff',
    textAlign: 'center',
    lineHeight: 32,
    opacity: 0.95,
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 50,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ffffffff',
  },
  activeDot: {
    backgroundColor: colors.button,
    width: 28,
  },
  startButton: {
    backgroundColor: colors.button,
    marginHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#ff4d94',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  skipButton: {
    alignItems: 'center',
    marginBottom: 40,
  },
  skipText: {
    color: '#fff',
    fontSize: 17,
    opacity: 0.8,
  },
});

export default WelcomeScreen;
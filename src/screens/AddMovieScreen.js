import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useMovies } from '../context/MovieContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../helpers/colors';
import { GENRE } from '../helpers/data';
import Header from '../components/Header';

const CATEGORIES = [
  'Watched', 'Plan to Watch',
];

const AddMovieScreen = ({ navigation, route }) => {
  const { addMovie, updateMovie, movies } = useMovies();
  const editingMovie = route.params?.movie || null;
  console.log('editingMovie', editingMovie)

  const [form, setForm] = useState({
    title: editingMovie?.title || '',
    year: editingMovie?.year || '',
    duration: editingMovie?.duration || '',
    director: editingMovie?.director || '',
    genre: editingMovie?.genre 
    ? (Array.isArray(editingMovie.genre) ? editingMovie.genre : [editingMovie.genre]) 
    : [],
    category: editingMovie?.category || 'Plan to Watch',
    rating: editingMovie?.rating || 0,
    notes: editingMovie?.notes || '',
    poster: editingMovie?.poster || null,
  });
  console.log('form', form.genre)

  useEffect(() => {
    if (editingMovie) {
      setForm({
        title: editingMovie.title || '',
        year: editingMovie.year || '',
        duration: editingMovie.duration || '',
        director: editingMovie.director || '',
        genre: editingMovie.genre 
        ? (Array.isArray(editingMovie.genre) ? editingMovie.genre : [editingMovie.genre])
        : [],
        category: editingMovie.category || 'Plan to Watch',
        rating: editingMovie.rating || 0,
        notes: editingMovie.notes || '',
        poster: editingMovie.poster || null,
      });
    }
  }, [editingMovie]);

  const pickPoster = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Permission required', 'Allow access to photo library to add a poster');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [2, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setForm({ ...form, poster: result.assets[0].uri });
    }
  };

  const handleSave = () => {
    if (!form.title.trim()) {
      Alert.alert('Error', 'Movie title is required!');
      return;
    }

    const movieData = {
      title: form.title.trim(),
      year: form.year.trim(),
      duration: form.duration,
      director: form.director.trim(),
      genre: form.genre,          
      category: form.category,
      rating: form.rating || 0,
      notes: form.notes.trim(),
      poster: form.poster,
      watched: form.category === 'Watched' ? true : false
    };

    if (editingMovie) {
      updateMovie(editingMovie.id, movieData);
      navigation.navigate('Home', { screen: 'Home' });
    } else {
      addMovie(movieData);
      navigation.goBack();
    }
  };

  return (
    <LinearGradient
      style={{flex: 1}}
      colors={[colors.gradiend1, colors.gradiend1, colors.gradiend2,]}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <Header title={!!editingMovie ? 'Edit Movie' : 'Add Movie'} />
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <TouchableOpacity onPress={pickPoster} style={styles.posterContainer}>
            {form.poster ? (
              <Image source={{ uri: form.poster }} style={styles.posterImage} />
            ) : (
              <View style={styles.posterPlaceholder}>
                <Text style={styles.posterText}>Tap to add poster</Text>
              </View>
            )}
          </TouchableOpacity>

          <Text style={styles.label}>Title *</Text>
          <TextInput
            style={styles.input}
            placeholder="Inception"
            placeholderTextColor="#999"
            value={form.title}
            onChangeText={(text) => setForm({ ...form, title: text })}
          />

          <Text style={styles.label}>Year</Text>
          <TextInput
            style={styles.input}
            placeholder="2010"
            keyboardType="numeric"
            value={form.year}
            onChangeText={(text) => setForm({ ...form, year: text })}
          />

          <Text style={styles.label}>Duration</Text>
          <TextInput
            style={styles.input}
            placeholder="Duration"
            value={form.duration}
            onChangeText={(text) => setForm({ ...form, duration: text })}
          />

          <Text style={styles.label}>Director</Text>
          <TextInput
            style={styles.input}
            placeholder="Christopher Nolan"
            value={form.director}
            onChangeText={(text) => setForm({ ...form, director: text })}
          />

          <Text style={styles.label}>Genre</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScrollContainer}
          >
            {GENRE.map((item) => {
              const isSelected = form.genre.includes(item.title);

              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.categoryButton,
                    isSelected && { backgroundColor: colors.button },
                  ]}
                  onPress={() => {
                    setForm(prev => ({
                      ...prev,
                      genre: prev.genre.includes(item.title)
                        ? prev.genre.filter(g => g !== item.title)  
                        : [...prev.genre, item.title],              
                    }));
                  }}
                >
                  <Text style={[
                    styles.categoryText,
                    isSelected && styles.categoryTextActive
                  ]}>
                    {item.title}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <Text style={styles.label}>Category</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScrollContainer}
          >
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryButton, 
                  form.category === cat && {backgroundColor: colors.button},
                ]}
                onPress={() => setForm({ ...form, category: cat })}
              >
                <Text
                  style={[
                    styles.categoryText,
                    form.category === cat && styles.categoryTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.label}>Rating</Text>
          <View style={styles.ratingContainer}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
              <TouchableOpacity
                key={star}
                onPress={() => setForm({ ...form, rating: star })}
              >
                <Image
                  source={
                    star <= form.rating
                      ? require('../../assets/add/star_filled.png') 
                      : require('../../assets/add/star_empty.png')  
                  }
                  style={styles.starIcon}
                />
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Notes</Text>
          <TextInput
            style={[styles.input, styles.notesInput]}
            placeholder="Mind-blowing plot twist..."
            multiline
            value={form.notes}
            onChangeText={(text) => setForm({ ...form, notes: text })}
          />

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Movie</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
    letterSpacing: 1,
  },
  label: {
    fontSize: 16,
    color: '#e0d4ff',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    color: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  notesInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  categoryButtonActive: {
    // backgroundColor: colors.button,
    borderColor: '#ffffffff',
  },
  categoryText: {
    color: '#ddd',
    fontSize: 14,
  },
  categoryTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: colors.button,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  posterContainer: {
    alignSelf: 'center',
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    borderStyle: 'dashed',
  },
  posterImage: {
    width: 200,
    height: 300,
    resizeMode: 'cover',
  },
  posterPlaceholder: {
    width: 160,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  posterText: {
    color: '#aaa',
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  ratingContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
    justifyContent: 'flex-start',
},
  starIcon: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
  categoryScrollContainer: {
    paddingHorizontal: 4,
    gap: 12,
    paddingVertical: 8,
  },
  categoryButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  categoryButtonActive: {
    backgroundColor: '#a00000ff',
    borderColor: '#ffffffff',
  },
  categoryText: {
    color: '#ddd',
    fontSize: 15,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default AddMovieScreen;
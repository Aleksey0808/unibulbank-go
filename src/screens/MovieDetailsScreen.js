import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../helpers/colors';
import Header from '../components/Header';
import { useMovies } from '../context/MovieContext';

const { width } = Dimensions.get('window');

const MovieDetailsScreen = ({ navigation, route }) => {
  const { deleteMovie } = useMovies();
  const movie = route.params?.movie;
  console.log('movie', movie.genre)

  const movieDelete = () => {
    deleteMovie(movie.id)
  }

  if (!movie) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Movie not found</Text>
      </View>
    );
  }

  return (
    <LinearGradient
      style={{ flex: 1 }}
      colors={[colors.gradiend1, colors.gradiend1, colors.gradiend2]}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <Header title={'Movie Details'} deleteFilm={movieDelete} />
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.posterContainer}>
            <Image
              source={{ uri: movie.poster || null }}
              style={styles.poster}
              defaultSource={require('../../assets/default_poster.jpg')} 
              resizeMode="cover"
            />
          </View>

          <Text style={styles.title}>{movie.title || 'Untitled'}</Text>
          <Text style={styles.year}>{movie.year || 'Year unknown'}</Text>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Category:</Text>
            <Text style={styles.value}>{movie.category || '—'}</Text>
          </View>

          {movie.director ? (
            <View style={styles.infoRow}>
              <Text style={styles.label}>Director:</Text>
              <Text style={styles.value}>{movie.director}</Text>
            </View>
          ) : null}

          {movie.genre && movie.genre.length > 0 && (
            <View style={styles.infoRow}>
              <Text style={styles.label}>Genre:</Text>
              <Text style={styles.value}>
                {Array.isArray(movie.genre) 
                  ? movie.genre.join(', ') 
                  : movie.genre}
              </Text>
            </View>
          )}

          {movie.duration ? (
            <View style={styles.infoRow}>
              <Text style={styles.label}>Duration:</Text>
              <Text style={styles.value}>{movie.duration}</Text>
            </View>
          ) : null}

          {movie.rating > 0 ? (
            <View style={styles.infoRow}>
              <Text style={styles.label}>My Rating:</Text>
              <Text style={styles.ratingValue}>★ {movie.rating}/10</Text>
            </View>
          ) : null}

          {movie.notes ? (
            <>
              <Text style={styles.notesLabel}>Notes</Text>
              <Text style={styles.notes}>{movie.notes}</Text>
            </>
          ) : null}

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => navigation.navigate('AddMovie', { movie })}
          >
            <Text style={styles.editButtonText}>Edit Movie</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  posterContainer: {
    width: width * 0.5,
    height: width * 0.7,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  poster: {
    width: '100%',
    height: '100%',
    backgroundColor: '#333',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  year: {
    fontSize: 18,
    color: '#aaa',
    marginBottom: 30,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    marginBottom: 12,
  },
  label: {
    color: '#e0d4ff',
    fontSize: 16,
    fontWeight: '600',
  },
  value: {
    color: '#fff',
    fontSize: 16,
    flex: 1,
    textAlign: 'right',
  },
  ratingValue: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'right',
  },
  notesLabel: {
    fontSize: 18,
    color: '#e0d4ff',
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  notes: {
    color: '#ddd',
    fontSize: 16,
    lineHeight: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 16,
    borderRadius: 12,
    width: '100%',
  },
  editButton: {
    backgroundColor: colors.button,
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginTop: 40,
    elevation: 8,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#ff6666',
    fontSize: 18,
  },
});

export default MovieDetailsScreen;
// src/screens/MovieApiNewsScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Linking,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../helpers/colors';
import Header from '../components/Header';

const TMDB_API_KEY = 'ab371c4de000b92cbef8791fc25d464f';

const MovieApiNewsScreen = ({ route, navigation }) => {
  const { movieId } = route.params; 
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovieDetails();
  }, [movieId]);

  const fetchMovieDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}&language=en-US`
      );
      const data = await response.json();

      setMovie({
        title: data.title || 'Untitled',
        originalTitle: data.original_title,
        poster: data.poster_path
          ? `https://image.tmdb.org/t/p/w500${data.poster_path}`
          : null,
        backdrop: data.backdrop_path
          ? `https://image.tmdb.org/t/p/w1280${data.backdrop_path}`
          : null,
        overview: data.overview || 'Description missing',
        releaseDate: data.release_date || 'Unknown',
        runtime: data.runtime ? `${data.runtime} min` : '—',
        genres: data.genres?.map(g => g.name).join(', ') || '—',
        voteAverage: data.vote_average ? data.vote_average.toFixed(1) : '—',
        tmdbUrl: `https://www.themoviedb.org/movie/${data.id}`,
      });
    } catch (error) {
      console.log('Error fetching movie details:', error);
    } finally {
      setLoading(false);
    }
  };

  const openTMDB = () => {
    if (movie?.tmdbUrl) {
      Linking.openURL(movie.tmdbUrl).catch(() => {});
    }
  };

  if (loading) {
    return (
      <LinearGradient style={{ flex: 1 }} colors={[colors.gradiend1, colors.gradiend2]}>
        <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#fff" />
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient style={{ flex: 1 }} colors={[colors.gradiend1, colors.gradiend2]}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Header title={'About the Film'} />

          {movie.backdrop ? (
            <Image source={{ uri: movie.backdrop }} style={styles.backdrop} />
          ) : (
            <View style={[styles.backdrop, { backgroundColor: '#222' }]} />
          )}

          <View style={styles.content}>
            <View style={styles.posterInfo}>
              {movie.poster ? (
                <Image source={{ uri: movie.poster }} style={styles.poster} />
              ) : (
                <View style={[styles.poster, styles.noPoster]}>
                  <Text style={styles.noPosterText}>No Image</Text>
                </View>
              )}

              <View style={styles.info}>
                <Text style={styles.title}>{movie.title}</Text>
                {movie.originalTitle !== movie.title && (
                  <Text style={styles.originalTitle}>{movie.originalTitle}</Text>
                )}
                <Text style={styles.rating}>★ {movie.voteAverage}</Text>
              </View>
            </View>

            <View style={styles.details}>
              <View style={styles.detailRow}>
                <Text style={styles.label}>Release date</Text>
                <Text style={styles.value}>{movie.releaseDate}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.label}>Duration</Text>
                <Text style={styles.value}>{movie.runtime}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.label}>Genres</Text>
                <Text style={styles.value}>{movie.genres}</Text>
              </View>
            </View>

            <View style={styles.overview}>
              <Text style={styles.overviewTitle}>Description</Text>
              <Text style={styles.overviewText}>{movie.overview}</Text>
            </View>

            <TouchableOpacity style={[styles.tmdbButton, {backgroundColor: colors.button,}]} onPress={openTMDB}>
              <Text style={styles.tmdbButtonText}>Open on The Movie DB →</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
  },
  back: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 20,
  },
  backdrop: {
    width: '100%',
    height: 220,
    marginTop: 20,
  },
  content: {
    padding: 16,
    marginTop: -60, 
  },
  posterInfo: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
  },
  poster: {
    width: 140,
    height: 210,
  },
  noPoster: {
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noPosterText: {
    color: '#777',
  },
  info: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  originalTitle: {
    color: '#ccc',
    fontSize: 16,
    marginTop: 4,
  },
  rating: {
    color: '#ff4d4dff',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
  },
  details: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  label: {
    color: '#aaa',
    fontSize: 15,
  },
  value: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  overview: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 30,
  },
  overviewTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  overviewText: {
    color: '#ddd',
    fontSize: 15,
    lineHeight: 22,
  },
  tmdbButton: {
    
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
  },
  tmdbButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
});

export default MovieApiNewsScreen;
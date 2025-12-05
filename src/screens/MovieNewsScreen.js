// src/screens/MovieNewsScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Linking,
  ActivityIndicator,
  TextInput, 
  Keyboard
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../helpers/colors';

const TMDB_API_KEY = 'ab371c4de000b92cbef8791fc25d464f';

const MovieNewsScreen = ({ navigation }) => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const handleFilterPress = (filter) => {
    setActiveFilter(filter);
    fetchNews(filter);
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);

    if (!query.trim()) {
      fetchNews(activeFilter);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=1`
      );
      const data = await response.json();

      const formatted = data.results.slice(0, 20).map(movie => ({
        id: movie.id,
        title: movie.title || movie.name || 'Без названия',
        image: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null,
        releaseDate: movie.release_date || 'Скоро',
        url: `https://www.themoviedb.org/movie/${movie.id}`,
      }));

      setNews(formatted);
    } catch (error) {
      console.log('Search error:', error);
      setNews([]);
    } finally {
      setLoading(false);
      Keyboard.dismiss();
    }
  };

const fetchNews = async (filter = 'All') => {
  setLoading(true);
  try {
    let endpoint = 'now_playing';

    if (filter === 'Reviews') endpoint = 'top_rated';
    if (filter === 'Trailers') endpoint = 'upcoming';
    if (filter === 'Interviews') endpoint = 'popular';

    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${endpoint}?api_key=${TMDB_API_KEY}&language=en-US&page=1`
    );
    const data = await response.json();

    const formatted = data.results.slice(0, 20).map(movie => ({
      id: movie.id,
      title: movie.title,
      image: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null,
      releaseDate: movie.release_date || 'Soon',
      url: `https://www.themoviedb.org/movie/${movie.id}`,
    }));

    setNews(formatted);
  } catch (error) {
    console.log('Error:', error);
    setNews([]);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
  fetchNews(activeFilter);
}, [activeFilter]);

  const openLink = (url) => {
    Linking.openURL(url).catch(() => {});
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
    style={styles.card} 
    onPress={() => navigation.navigate('MovieApiDetails', { movieId: item.id })}
    >
      {item.image ? (
        <Image source={{ uri: item.image }} style={styles.poster} />
      ) : (
        <View style={styles.noPoster}>
          <Text style={styles.noPosterText}>No Image</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.date}>Release: {item.releaseDate}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <LinearGradient style={{ flex: 1 }} colors={[colors.gradiend1, colors.gradiend2]}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search movie..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={handleSearch}
            clearButtonMode="while-editing"
            autoCorrect={false}
            returnKeyType="search"
            onSubmitEditing={() => Keyboard.dismiss()}
          />
        </View>

        <View style={styles.filters}>
          {['All', 'Reviews', 'Trailers', 'Interviews'].map(f => (
            <TouchableOpacity
              key={f}
              style={[
                styles.filterBtn,
                activeFilter === f && styles.activeBtn
              ]}
              onPress={() => handleFilterPress(f)}
            >
              <Text style={[
                styles.filterText,
                activeFilter === f && styles.filterTextActive
              ]}>
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Content */}
        {loading ? (
          <ActivityIndicator size="large" color="#fff" style={{ marginTop: 100 }} />
        ) : (
          <FlatList
            data={news}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
        )}
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    color: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 30,
    fontSize: 16,
  },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    flexWrap: 'wrap',
  },
  filterBtn: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.15)',
    zIndex: 999,
  },
  activeBtn: {
    backgroundColor: colors.button,
  },
  filterText: {
    color: '#ddd',
    fontWeight: '600',
    fontSize: 15,
  },
  filterTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    flexDirection: 'row',
  },
  poster: {
    width: 120,
    height: 180,
  },
  noPoster: {
    width: 120,
    height: 180,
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
    justifyContent: 'space-between',
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  date: {
    color: '#aaa',
    fontSize: 14,
  },
});

export default MovieNewsScreen;
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useMovies } from '../context/MovieContext';
import colors from '../helpers/colors';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; 

const HomeScreen = ({ navigation }) => {
  const { movies, toggleFavorite, isFavorite, markAsWatched, isWatched } = useMovies();
  const [activeFilter, setActiveFilter] = useState('All');
  console.log(movies)

  const handleFilterPress = (filter) => {
    setActiveFilter(filter);
  };

  const filteredMovies = movies.filter(movie => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Watched') return movie.category === 'Watched' || movie.watched === true;
    if (activeFilter === 'Plan to Watch') return movie.category === 'Plan to Watch';
    return movie.category === activeFilter;
  }
  );
  // console.log('filteredArticles', filteredMovies)

  const renderMovie = ({ item }) => {
    // console.log(item)
    return(
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('MovieDetails', { movie: item })}
      activeOpacity={0.9}
    >
      <View style={styles.wrapperButton}>
        <TouchableOpacity
          style={styles.favorite}
          onPress={() => markAsWatched(item.id)}
        >
          {item.watched ?
            <Image style={styles.icon} source={require('../../assets/video.png')} />
            :
            <Image style={styles.icon} source={require('../../assets/vodeOff.png')} />
          }
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.favorite}
          onPress={() => toggleFavorite(item.id)}
        >
          {isFavorite(item.id) ?
            <Image style={styles.icon} source={require('../../assets/isFavorite.png')} />
            :
            <Image style={styles.icon} source={require('../../assets/favorite2.png')} />
          }
        </TouchableOpacity>
      </View>
      <Image
        source={{ uri: item.poster || null }}
        style={styles.poster}
        defaultSource={require('../../assets/default_poster.jpg')} 
        resizeMode="cover"
      />

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title || 'Untitled'}
        </Text>

        <View style={styles.bottomRow}>
          <Text style={styles.year}>{item.year || '—'}</Text>
          {item.rating > 0 && (
            <Text style={styles.rating}>★ {item.rating}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
    )
  };

  return (
    <LinearGradient
      style={{ flex: 1 }}
      colors={[colors.gradiend1, colors.gradiend2, colors.gradiend2, colors.gradiend1]}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 0 }}
    >
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>My Movies</Text>
        <View style={styles.filters}>
          {['All', 'Watched', 'Plan to Watch'].map(f => (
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
        {movies.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No movies yet</Text>
            <Text style={styles.emptySub}>Tap + to add your first one</Text>
          </View>
        ) : (
          <FlatList
            data={filteredMovies}
            renderItem={renderMovie}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.row}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        )}

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddMovie')}
        >
          <Image source={require('../../assets/add.png')} />
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  header: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 30,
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
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#ffffff22',
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
  },
  wrapperButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
  },
  favorite: {
    // position: 'absolute',
    // top: 10,
    // right: 10,
    // zIndex: 999,
  },
  icon: {
    height: 30,
    width: 30,
  },
  poster: {
    width: '100%',
    height: 200,
    backgroundColor: '#333',
  },
  info: {
    padding: 10,
    justifyContent: 'space-between',
    minHeight: 90,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 20,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  year: {
    color: '#d4d4d4ff',
    fontSize: 14,
  },
  rating: {
    color: '#FFD700',
    fontSize: 15,
    fontWeight: 'bold',
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 24,
    color: '#aaa',
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 16,
    color: '#777',
  },
  addButton: {
    position: 'absolute',
    bottom: 70,
    right: 10,
  },
});

export default HomeScreen;
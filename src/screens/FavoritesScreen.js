import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useMovies } from '../context/MovieContext';  
import { AntDesign } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../helpers/colors';
import LinearGradient from 'react-native-linear-gradient';

const FavoritesScreen = ({ navigation }) => {
  const { movies, favorites, toggleFavorite, isFavorite } = useMovies();           

  const favoriteMovies = favorites
    .map((id) => movies.find((movie) => movie.id === id))
    .filter(Boolean);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => navigation.navigate('MovieDetails', { movie: item })}
    >
      <Image
        source={{ uri: item.poster || null }}
        style={styles.image}
        defaultSource={require('../../assets/default_poster.jpg')} 
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title || item.name}
        </Text>
        {item.price !== undefined ? (
          <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        ) : null}
      </View>
      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={() => toggleFavorite(item.id)}
      >
        {isFavorite(item.id) ?
          <Image style={{height: 30, width: 30}} source={require('../../assets/isFavorite.png')} />
          :
          <Image style={{height: 30, width: 30}} source={require('../../assets/favorite2.png')} />
        }
      </TouchableOpacity>
    </TouchableOpacity>
  );


  return (
    <LinearGradient
        style={{ flex: 1 }}
        colors={[colors.gradiend1, colors.gradiend2, colors.gradiend2, colors.gradiend1]}
      >
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titleHeader}>My Favorites List</Text>
      </View>
      <FlatList
        data={favoriteMovies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => {
          return(
          <View style={styles.emptyContainer}>
            <Image style={{height: 80, width: 80,}} source={require('../../assets/empty.png')} />
            <Text style={styles.emptyTitle}>Favorites are empty</Text>
            <Text style={styles.emptyText}>
              Add movies to your favorites by clicking on the heart ❤️
            </Text>
            <TouchableOpacity
              style={styles.shopButton}
              onPress={() => navigation.goBack()} 
            >
              <Text style={styles.shopButtonText}>Return to films</Text>
            </TouchableOpacity>
          </View>
          )
        }}
      />
    </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  titleHeader: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 700
  },
  list: { 
    padding: 16 
  },
  itemContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff22',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },
  image: { 
    width: 100, 
    height: 100, 
    resizeMode: 'cover' 
  },
  info: { 
    flex: 1, 
    padding: 12, 
    justifyContent: 'space-between' 
  },
  title: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#333' 
  },
  price: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#333' 
  },
  favoriteButton: { 
    padding: 16, 
    justifyContent: 'center' 
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginTop: 24, 
    color: '#333' 
  },
  emptyText: {
    fontSize: 16,
    color: '#ffffffff',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 22,
  },
  shopButton: {
    marginTop: 32,
    backgroundColor: colors.button,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 8,
  },
  shopButtonText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: '600' 
  },
});

export default FavoritesScreen;
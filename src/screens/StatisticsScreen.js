import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { PieChart, BarChart } from 'react-native-chart-kit';
import { AntDesign, MaterialCommunityIcons } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Entypo from '@expo/vector-icons/Entypo';
import colors from '../helpers/colors';
import { useMovies } from '../context/MovieContext';

const { width } = Dimensions.get('window');

const StatisticsScreen = ({ navigation }) => {
  const { movies, favorites } = useMovies();

  const totalMovies = movies.length;
  const watchedMovies = movies.filter(m => m.watched).length;
  const inMyList = movies.filter(m => m.category === "Plan to Watch").length;
  const percentWatched = (watchedMovies / totalMovies) * 100;
  const percentWatchedRounded = percentWatched.toFixed(1);
  console.log(percentWatchedRounded)

  const avgRating = movies.reduce((sum, m) => sum + (m.rating || 0), 0) / totalMovies || 0;

  const genreCount = movies.reduce((acc, m) => {
    const genre = m.genre || [];
    acc[genre] = (acc[genre] || 0) + 1;
    return acc;
  }, {});

  const genreData = Object.entries(genreCount)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)
    .map(([name, value]) => ({ name, value }));

  const pieData = [
    {
      name: 'Viewed',
      count: watchedMovies,
      color: '#ff6b6b',
      legendFontColor: '#fff',
      legendFontSize: 14,
    },
    {
      name: 'On the list',
      count: inMyList,
      color: '#4ecdc4',
      legendFontColor: '#fff',
      legendFontSize: 14,
    },
  ].filter(item => item.count > 0);
  const monthlyData = movies.reduce((acc, m) => {
    const date = new Date(m.createdAt);
    const month = date.toLocaleString('ru-RU', { month: 'short' });
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {});

  return (
    <LinearGradient
      style={{ flex: 1 }}
      colors={[colors.gradiend1, colors.gradiend2, colors.gradiend2, colors.gradiend1]}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.titleHeader}>Stats Films</Text>
        </View>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>

          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Entypo name="folder-video" size={28} color="#dededeff" />
              <Text style={styles.statNumber}>{totalMovies}</Text>
              <Text style={styles.statLabel}>Total films</Text>
            </View>

            <View style={styles.statCard}>
              <AntDesign name="heart" size={28} color="#ff6b6b" />
              <Text style={styles.statNumber}>{favorites.length}</Text>
              <Text style={styles.statLabel}>Favorites</Text>
            </View>

            <View style={styles.statCard}>
              <AntDesign name="eye" size={28} color="#4ecdc4" />
              <Text style={styles.statNumber}>{watchedMovies}</Text>
              <Text style={styles.statLabel}>Watched</Text>
            </View>

            <View style={styles.statCard}>
              <AntDesign name="star" size={28} color="#ffe66d" />
              <Text style={styles.statNumber}>{avgRating.toFixed(1)}</Text>
              <Text style={styles.statLabel}>Average rating</Text>
            </View>

            <View style={styles.statCard}>
              <MaterialIcons name="queue-play-next" size={24} color="#a29bfe" />
              <Text style={styles.statNumber}>{inMyList}</Text>
              <Text style={styles.statLabel}>In the plan</Text>
            </View>

            <View style={styles.statCard}>
              <FontAwesome name="percent" size={24} color="#5b50fcff" />
              <Text style={styles.statNumber}>{percentWatchedRounded}</Text>
              <Text style={styles.statLabel}>Percent Watched Films</Text>
            </View>
          </View>

          {pieData.length > 0 && (
            <View style={styles.chartContainer}>
              <Text style={styles.chartTitle}>Distribution</Text>
              <PieChart
                data={pieData.map(d => ({
                  ...d,
                  population: d.count,
                }))}
                width={width - 60}
                height={220}
                chartConfig={{
                  backgroundGradientFrom: '#000',
                  backgroundGradientTo: '#000',
                  color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                }}
                accessor="count"
                backgroundColor="transparent"
                paddingLeft="15"
                absolute
              />
            </View>
          )}

          {/* {genreData.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Top genres</Text>
              {genreData.map((g, i) => (
                <View key={i} style={styles.genreRow}>
                  <Text style={styles.genreName}>{g.name}</Text>
                  <View style={styles.genreBar}>
                    <View style={[styles.genreFill, { width: `${(g.value / totalMovies) * 100}%` }]} />
                  </View>
                  <Text style={styles.genreCount}>{g.value}</Text>
                </View>
              ))}
            </View>
          )} */}

        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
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
  statsGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  statCard: {
    backgroundColor: '#ffffff22',
    borderRadius: 16,
    padding: 10,
    width: '30%',
    height: 140,
    alignItems: 'center',
    marginBottom: 16,
  },
  statNumber: { 
    fontSize: 36, 
    fontWeight: 'bold', 
    color: '#fff', 
    marginTop: 8 
  },
  statLabel: { 
    fontSize: 14, 
    color: '#ccc', 
    marginTop: 4,
    textAlign: 'center'
  },
  chartContainer: {
    alignItems: 'center',
    marginVertical: 20,
    backgroundColor: '#ffffff11',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
  },
  chartTitle: { 
    fontSize: 20, 
    fontWeight: '600', 
    color: '#fff', 
    marginBottom: 12 
  },
  section: { 
    padding: 20 
  },
  sectionTitle: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#fff', 
    marginBottom: 16 
  },
  genreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  genreName: { 
    color: '#fff', 
    width: 100 }
    ,
  genreBar: {
    flex: 1,
    height: 20,
    backgroundColor: '#333',
    borderRadius: 10,
    marginHorizontal: 12,
    overflow: 'hidden',
  },
  genreFill: {
    height: '100%',
    backgroundColor: '#ffe66d',
    borderRadius: 10,
  },
  genreCount: { 
    color: '#ccc', 
    width: 30, 
    textAlign: 'right' 
  },
});

export default StatisticsScreen;
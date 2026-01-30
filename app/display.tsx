import { useCallback } from 'react'
import { FlatList, ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSQLiteContext } from 'expo-sqlite'
import { useFocusEffect } from '@react-navigation/native'
import { useState } from 'react'

interface Farm {
  id: number;
  farm_name: string;
  crop_type: string;
  fertilizer_used: string;
}

const display = () => {
  const [data, setData] = useState<Farm[]>([])
  const [loading, setLoading] = useState(true)
  const db = useSQLiteContext();

  const fetchData = async () => {
    try {
      setLoading(true);
      const result = await db.getAllAsync('SELECT * FROM farms;') as Farm[];
      setData(result);
    } catch (error) {
      console.error("Error fetching data: ", error);
    } finally {
      setLoading(false);
    }
  };

  // Refresh data every time the screen comes into focus
  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [])
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2C2C2C" />
        <Text style={styles.loadingText}>Loading farms...</Text>
      </View>
    );
  }

  return (
  <>
    <SafeAreaView />
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.farmName}>{item.farm_name}</Text>
          </View>
          
          <View style={styles.cardBody}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Crop Type:</Text>
              <Text style={styles.value}>{item.crop_type}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.label}>Fertilizer Used:</Text>
              <Text style={styles.value}>{item.fertilizer_used}</Text>
            </View>
          </View>
        </View>
      )}
      ListEmptyComponent={
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No farms available</Text>
          <Text style={styles.emptySubtext}>Add your first farm to get started</Text>
        </View>
      }
    /> 
  </>

  );
}

export default display

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  contentContainer: {
    padding: 16,
    paddingTop: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#3A3A3A',
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  cardHeader: {
    backgroundColor: '#2C2C2C',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  farmName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  cardBody: {
    padding: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3A3A3A',
  },
  value: {
    fontSize: 14,
    fontWeight: '400',
    color: '#5A5A5A',
    flex: 1,
    textAlign: 'right',
    marginLeft: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C2C2C',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#7A7A7A',
    textAlign: 'center',
  },
});

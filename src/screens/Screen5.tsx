import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Screen3'>;

export default function Screen5({ navigation }: Props) {
  return (
    <ScrollView style={styles.container}>

      {/* Map image */}
      <View style={styles.mapContainer}>
        <Image
          source={require('../assets/map.jpg')}
          style={styles.mapImage}
          resizeMode="cover"
        />

        {/* Settings Icon */}
                  <TouchableOpacity
                    style={styles.settingsButton}
                    onPress={() => navigation.navigate("settings")}
                  >
                    <Text style={styles.settingsIcon}>⚙️</Text>
                  </TouchableOpacity>

        {/* Red Close Button */}
        <Pressable
              style={styles.closeButton}
              onPress={() => navigation.navigate("Screen1")}
                >
                  <Text style={{ fontSize: 32, color: "white" }}>✕</Text>
                </Pressable>

      </View>

      {/* Search panel */}

        {/* search bar */}
        <View style={styles.searchSection}>
                  <Pressable
                    style={styles.searchBar}
                    onPress={() => navigation.navigate("Screen6")}
                  >
                    <Text style={styles.searchIcon}>🔍</Text>
                    <Text style={styles.searchInput}>Where to?</Text>
        </Pressable>

        {/* shortcut icons */}
        <View style={styles.quickRow}>
          <TouchableOpacity style={styles.quickButton}>
            <Text style={styles.quickIcon}>🏠</Text>
            <Text style={styles.quickLabel}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickButton}>
            <Text style={styles.quickIcon}>💼</Text>
            <Text style={styles.quickLabel}>Work</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickButton}>
            <Text style={styles.quickIcon}>❤️</Text>
            <Text style={styles.quickLabel}>Saved</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Depart now button */}
      <View style={styles.departRow}>
        <View style={styles.departChip}>
          <Text style={styles.departText}>Depart now</Text>
          <Text style={{ fontSize: 18 }}>⌄</Text>
        </View>
      </View>

      {/* Recent locations header */}
      <View style={styles.recentHeader}>
        <Text style={styles.recentTitle}>Recent Locations</Text>
        <TouchableOpacity>
          <Text style={styles.clearText}>clear</Text>
        </TouchableOpacity>
      </View>

      {/* Recent location cards */}
      {renderRecentLocation("Trader Joe’s", "6343 Penn Ave")}
      {renderRecentLocation("Pittsburgh International Airport", "1000 Airport Blvd")}
      {renderRecentLocation("Cathedral of Learning", "4200 Fifth Ave")}

    </ScrollView>
  );
}

/* reusable component */
function renderRecentLocation(name: string, address: string) {
  return (
    <View style={cardStyles.card}>
      <Text style={cardStyles.icon}>📍</Text>

      <View style={{ flex: 1 }}>
        <Text style={cardStyles.name}>{name}</Text>
        <Text style={cardStyles.address}>{address}</Text>
      </View>
    </View>
  );
}

/*  STYLES  */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEE' },

  mapContainer: { width: '100%', height: 250 },
  mapImage: { width: '100%', height: '100%' },

    settingsButton: {
        position: 'absolute',
        top: 20,
        left: 20,
        padding: 8,
          width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "#e0e0e0",
        justifyContent: "center",
        alignItems: "center",
      },
      settingsIcon: {
        fontSize: 22,
      },


  filterButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    padding: 6,
  },
   closeButton: {
      position: "absolute",
      top: 20,
      right: 20,
      backgroundColor: "#E53935",
      width: 55,
      height: 55,
      borderRadius: 30,
      justifyContent: "center",
      alignItems: "center",
    },

  searchSection: {
    backgroundColor: '#C3E6D6',
    marginHorizontal: 16,
    marginTop: -40,
    borderRadius: 20,
    padding: 16,
  },

  searchBar: {
    flexDirection: 'row',
    backgroundColor: '#F0F0F0',
    borderRadius: 15,
    paddingHorizontal: 10,
    alignItems: 'center',
    height: 45,
    marginBottom: 12,
  },

  searchIcon: { fontSize: 20, marginRight: 8, color: 'white' },
  searchInput: { fontSize: 16, color: 'black' },

  quickRow: { flexDirection: 'row', justifyContent: 'space-between' },
  quickButton: { alignItems: 'center', flex: 1 },
  quickIcon: { fontSize: 28 },
  quickLabel: { fontSize: 14, marginTop: 4 },

  departRow: {
    marginTop: 16,
    paddingHorizontal: 20,
  },

  departChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D5D5D5',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },

  departText: { fontSize: 16, marginRight: 6 },

  recentHeader: {
    marginTop: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  recentTitle: { fontSize: 18, fontWeight: 'bold' },
  clearText: { fontSize: 16, color: '#777' },
});

const cardStyles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#CFCFCF',
    marginHorizontal: 20,
    marginTop: 14,
    padding: 14,
    borderRadius: 16,
  },

  icon: {
    fontSize: 28,
    marginRight: 12,
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  address: {
    fontSize: 14,
    marginTop: 2,
    color: '#333',
  },
});

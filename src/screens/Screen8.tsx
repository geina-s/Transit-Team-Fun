// Screen8.tsx
import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Pressable } from 'react-native';
import { useNavigation } from "@react-navigation/native";
export default function Screen8() {
      const navigation = useNavigation();
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {/* MAP */}
      <View style={styles.mapContainer}>
        <Image
          // change extension here if your file is .jpg instead of .png
          source={require('../assets/zoomedMap.png')}
          style={styles.mapImage}
          resizeMode="cover"
        />

        {/* Settings gear */}
        <TouchableOpacity style={styles.settingsButton}>
          <Text style={styles.settingsIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* GREEN BANNER + END BUTTON */}
      <View style={styles.bannerRow}>
        <View>
          <Text style={styles.bannerMain}>Leave in 10 mins</Text>
          <Text style={styles.bannerSub}>Arrive by 5:33 pm</Text>
        </View>

        <Pressable
                  style={styles.endButton}
                  onPress={() => navigation.navigate("Screen1")}
                >
                  <Text style={styles.endButtonText}>End</Text>
                </Pressable>
      </View>

      {/* BUS LEG CARD */}
      <View style={styles.cardWrapper}>
        <View style={[styles.legCard, styles.busCard]}>
          {/* Top row – route + time */}
          <View style={styles.legRow}>
            <Text style={styles.routeTitle}>71A  Outbound to  Highland Park</Text>
            <Text style={styles.dimTime}>5:00 pm</Text>
          </View>

          {/* Stop 1 */}
          <View style={styles.legRow}>
            <Text style={styles.legText}>Fifth Ave + University Pl</Text>
            <Text style={styles.highlightTime}>5:05 pm</Text>
          </View>

          {/* Stops before */}
          <View style={styles.legRow}>
            <Text style={styles.legText}>:   5 stops before ⌄</Text>
            <Text style={styles.dimTime}>{' '}</Text>
          </View>

          {/* Stop 2 */}
          <View style={styles.legRow}>
            <Text style={styles.legText}>North Craig + Bayard St</Text>
            <Text style={styles.highlightTime}>5:23 pm</Text>
          </View>
        </View>
      </View>

      {/* DOWN ARROW */}
      <Text style={styles.downArrow}>⬇️</Text>

      {/* WALK LEG CARD */}
      <View style={styles.cardWrapper}>
        <View style={[styles.legCard, styles.walkCard]}>
          {/* Top row */}
          <View style={styles.legRow}>
            <Text style={styles.routeTitle}>Walk</Text>
            <Text style={styles.highlightTime}>5:23 pm</Text>
          </View>

          {/* Location line */}
          <View style={styles.legRow}>
            <Text style={styles.legText}>North Craig + Bayard St</Text>
            <Text style={styles.dimTime}>10 mins</Text>
          </View>

          {/* Spacer row with colon, like the mock */}
          <View style={styles.legRow}>
            <Text style={styles.legText}>:</Text>
            <Text style={styles.dimTime}>{' '}</Text>
          </View>

          {/* Final destination */}
          <View style={styles.legRow}>
            <Text style={styles.legText}>6343 Penn Ave  📍</Text>
            <Text style={styles.highlightTime}>5:33 pm</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
  },
  contentContainer: {
    paddingBottom: 24, // ensures last card isn’t cut off
  },

  /* MAP */
  mapContainer: {
    width: '100%',
    height: 320,
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  settingsButton: {
    position: 'absolute',
    top: 18,
    left: 18,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFFEE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsIcon: {
    fontSize: 20,
  },

  /* BANNER + END BUTTON */
  bannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: -40, // overlaps map like the mock
    backgroundColor: '#235620',
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 18,
    elevation: 3,
  },
  bannerMain: {
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 2,
  },
  bannerSub: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  endButton: {
    marginLeft: 'auto',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E53A32',
    justifyContent: 'center',
    alignItems: 'center',
  },
  endButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },

  /* CARDS */
  cardWrapper: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  legCard: {
    backgroundColor: '#DDDDDD',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  busCard: {
    borderWidth: 3,
    borderColor: '#F4A7A7', // soft red
  },
  walkCard: {
    borderWidth: 3,
    borderColor: '#73C97E', // green
  },

  legRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  routeTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  legText: {
    fontSize: 14,
  },
  dimTime: {
    fontSize: 14,
    color: '#666',
  },
  highlightTime: {
    fontSize: 14,
    color: '#E53935',
  },

  /* DOWN ARROW */
  downArrow: {
    textAlign: 'center',
    fontSize: 32,
    marginTop: 10,
    marginBottom: 6, // tighten space before green card
  },
});

import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput, ScrollView, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useNavigation } from '@react-navigation/native';


export default function Screen3() {
  const navigation = useNavigation();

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


          {/* Green Location Dot */}
          <View style={styles.greenDot} />
        </View>

        {/* Search panel */}
                <View style={styles.searchSection}>
                  <Pressable
                    style={styles.searchBar}
                    onPress={() => navigation.navigate("Screen5")}
                  >
                    <Text style={styles.searchIcon}>🔍</Text>
                    <Text style={styles.searchInput}>Where to?</Text>
                  </Pressable>

                  {/* HOME / WORK / SAVED */}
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

      {/* Transportation method icons */}
      <View style={styles.transportRow}>

        <Pressable
          style={[
            styles.circleIcon,
            {
              backgroundColor: '#FFB6C1',
            }
          ]}
          onPress={() => navigation.navigate("Screen2")}
        >
          <Text style={{ fontSize: 26 }}>🚌</Text>
        </Pressable>

        <Pressable
                  style={[
                    styles.circleIcon,
                    {
                      backgroundColor: '#D8CCFF',
                      borderWidth: 3,
                      borderColor: 'black',
                    }
                  ]}
                  onPress={() => navigation.navigate("Screen1")}
                >
                  <Text style={{ fontSize: 26 }}>🚆</Text>
        </Pressable>

         <Pressable
                  style={[
                    styles.circleIcon,
                    {
                      backgroundColor: '#C99B8F',
                    }
                  ]}
                  onPress={() => navigation.navigate("Screen4")}
                >
                  <Text style={{ fontSize: 26 }}>🚲</Text>
         </Pressable>

      </View>

      {renderBusCard("South Hills Junction", "Outbound to Library")}
      {renderBusCard("Fallowfield", "Allegheny")}
      {renderBusCard("Mount Lebanon", "Outbound to South Hills Village")}

      </ScrollView>
    );
  }

  /* Helper component */
  function renderBusCard(route: string, direction: string) {
    return (
      <View style={cardStyles.card}>
        <View>
          <Text style={cardStyles.routeText}>{route}</Text>
          <Text style={cardStyles.directionText}>{direction}</Text>
        </View>

        <View style={cardStyles.timeContainer}>
          <Text style={cardStyles.timeText}>3 mins</Text>
          <Text style={cardStyles.timeText}>15 mins</Text>
        </View>
      </View>
    );
  }

  /* Helper component for POGOH card */
  function renderPogohCard(station: string, location: string, bikes: number, scooters: number, availability: string) {
    return (
      <View style={cardStyles.card}>
        <View>
          <Text style={cardStyles.routeText}>{station}</Text>
          <Text style={cardStyles.directionText}>{location}</Text>
        </View>

        <View style={cardStyles.timeContainer}>
          <Text style={cardStyles.timeText}>🚲 {bikes}</Text>
          <Text style={cardStyles.timeText}>🛴 {scooters}</Text>
          <Text style={cardStyles.timeText}>{availability}</Text>
        </View>
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#EEE' },

    mapContainer: { width: '100%', height: 350 },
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


    greenDot: {
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: '#41C46A',
      position: 'absolute',
      top: '45%',
      left: '50%',
    },

    searchSection: {
          backgroundColor: '#C3E6D6',
          marginHorizontal: 16,
          marginTop: -40,
          borderRadius: 20,
          padding: 16,
          elevation: 4,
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
        searchInput: { flex: 1, color: 'black' },

    quickRow: { flexDirection: 'row', justifyContent: 'space-between' },
    quickButton: { alignItems: 'center', flex: 1 },
    quickIcon: { fontSize: 28 },
    quickLabel: { fontSize: 14, marginTop: 4 },

    transportRow: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginTop: 20,
      marginBottom: 20
    },

    circleIcon: {
      width: 70,
      height: 70,
      borderRadius: 35,
      justifyContent: 'center',
      alignItems: 'center'
    },

    card: {
      backgroundColor: '#DADADA',
      margin: 16,
      padding: 16,
      borderRadius: 12,
    },

    cardTitle: { fontSize: 18, fontWeight: 'bold' },
    cardSubtitle: { fontSize: 14, color: '#444' },
    time: { textAlign: 'right' },
  });
  const cardStyles = StyleSheet.create({
    card: {
      width: "90%",
      backgroundColor: "#E5E5E5",
      alignSelf: "center",
      borderRadius: 15,
      padding: 12,
      marginBottom: 15,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    routeText: { fontSize: 20, fontWeight: "bold" },
    directionText: { fontSize: 14, marginTop: 4 },

    timeContainer: { alignItems: "flex-end" },
    timeText: { fontSize: 14 },
  });
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Pressable,
  TouchableOpacity
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Screen7() {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>
      {/* Map image */}
      <View style={styles.mapContainer}>
        <Image
          source={require("../assets/alertedMap.png")}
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
          onPress={() => navigation.goBack()}
        >
          <Text style={{ fontSize: 32, color: "white" }}>✕</Text>
        </Pressable>
      </View>

      {/* Green GO box */}
      <View style={styles.greenBox}>
        <View>
          <Text style={styles.leaveText}>Leave in 10 mins</Text>
          <Text style={styles.arriveText}>Arrive by 5:33 pm</Text>
        </View>

        <Pressable
          style={styles.goButton}
          onPress={() => navigation.navigate("Screen8")}
        >
          <Text style={styles.goButtonText}>GO</Text>
        </Pressable>

      </View>

      {/* first grey card */}
      <View style={[styles.card, { borderColor: "#FFB6C1" }]}>
        <Text style={styles.timeRange}>71A</Text>
        <Text style={styles.subtitle}>Outbound to Highland Park</Text>

        <View style={styles.row}>
          <Text>Fifth Ave + University Pl</Text>
          <Text style={styles.redTime}>5:05 pm</Text>
        </View>

        <View style={styles.row}>
          <Text>:   5 stops before</Text>
        </View>

        <View style={styles.row}>
          <Text>North Craig + Bayard St</Text>
          <Text style={styles.redTime}>5:23 pm</Text>
        </View>
      </View>

      <Text style={styles.downArrow}>⬇️</Text>

      {/* second grey box */}
      <View style={[styles.card, { borderColor: "#97e59d" }]}>
        <Text style={styles.subtitle}>Walk</Text>

        <View style={styles.row}>
          <Text>North Craig + Bayard St</Text>
          <Text>5:23 pm</Text>
        </View>

        <View style={styles.row}>
          <Text>:   10 mins</Text>
        </View>

        <View style={styles.row}>
          <Text>6343 Penn Ave</Text>
          <Text>5:33 pm</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },

  mapContainer: { width: "100%", height: 300 },
  mapImage: { width: "100%", height: "100%" },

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

  greenBox: {
    backgroundColor: "#315C2B",
    marginHorizontal: 20,
    marginTop: -40,
    borderRadius: 25,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  leaveText: { color: "white", fontSize: 16 },
  arriveText: { color: "white", fontSize: 16 },

  goButton: {
    backgroundColor: "#7CFF71",
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  goText: { fontSize: 22, fontWeight: "bold" },

  card: {
    backgroundColor: "#D9D9D9",
    borderWidth: 3,
    marginHorizontal: 25,
    borderRadius: 16,
    padding: 15,
    marginTop: 25,
  },

  timeRange: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  redTime: {
    color: "red",
    fontWeight: "600",
  },

  downArrow: {
    fontSize: 40,
    alignSelf: "center",
    marginVertical: 0,
  },
});

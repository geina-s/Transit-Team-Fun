import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Pressable
} from "react-native";
import { useNavigation } from '@react-navigation/native';



export default function Screen6() {
    const navigation = useNavigation();
  return (
    <ScrollView style={styles.container}>

      {/* ===================================================== */}
      {/* TOP GREEN AREA */}
      {/* ===================================================== */}
      <View style={styles.topArea}>

        {/* Close Button */}
        <Pressable
          style={styles.closeBtn}
          onPress={() => navigation.navigate("Screen5")}
        >
          <Text style={styles.closeX}>✖</Text>
        </Pressable>


        {/* Address + Swap */}
        <View style={styles.addressRowWrapper}>

          {/* Address Inputs */}
          <View style={styles.addressContainer}>
            <View style={styles.addressRow}>
              <View style={styles.greenDot} />
              <Text style={styles.addressText}>Current location</Text>
            </View>

            <View style={styles.addressRow}>
              <View style={styles.whiteDot} />
              <Text style={styles.addressText}>6343 Penn Ave</Text>
            </View>
          </View>

          {/* Swap Arrows on the RIGHT side */}
          <View style={styles.swapWrapper}>
            <Text style={styles.swapIcon}>⇅</Text>
          </View>

        </View>
      </View>


      {/* ===================================================== */}
      {/* DEPART NOW + REFRESH ROW */}
      {/* ===================================================== */}
      <View style={styles.departRow}>
        <View style={styles.departNowBtn}>
          <Text style={styles.departNowText}>Depart now</Text>
        </View>

        <View style={styles.refreshBtn}>
          <Text style={{ fontSize: 20 }}>🔄</Text>
        </View>
      </View>

      {/* Options Label */}
      <Text style={styles.optionsLabel}>Options</Text>

      {/* ===================================================== */}
      {/* FIRST OPTION CARD */}
      {/* ===================================================== */}
      <Pressable style={styles.optionCard} onPress={() => navigation.navigate("Screen7")}>
        <Text style={styles.timeRange}>5:05 pm - 5:20 pm</Text>

        {/* Bus Segment */}
        <Text style={styles.segmentTitle}>🚌71A  Outbound to  Highland Park</Text>
        <View style={styles.routeRow}>
          <Text style={styles.locationText}>Fifth Ave + University Pl</Text>
          <Text style={styles.timeTextRed}>5:00 pm</Text>
        </View>
        <View style={styles.routeRow}>
          <Text style={styles.locationText}>North Craig + Bayard St</Text>
          <Text style={styles.timeTextRed}>5:05 pm</Text>
        </View>

        {/* Walk Segment */}
        <Text style={styles.walkTitle}>🚶Walk</Text>
        <View style={styles.routeRow}>
          <Text style={styles.locationText}>5 minutes</Text>
          <Text style={styles.timeText}>5:15 pm</Text>
        </View>
        <View style={styles.routeRow}>
          <Text style={styles.locationText}>6343 Penn Ave</Text>
          <Text style={styles.timeText}>5:20 pm</Text>
        </View>
      </Pressable>

      {/* ===================================================== */}
      {/* SECOND OPTION CARD */}
      {/* ===================================================== */}
      <View style={styles.optionCard}>
        <Text style={styles.timeRange}>5:05 pm - 5:25 pm</Text>

        {/* Bus Segment */}
        <Text style={styles.segmentTitle}>🚌P3  Outbound to Swissvalle</Text>
        <View style={styles.routeRow}>
          <Text style={styles.locationText}>Fifth Ave + University Pl</Text>
          <Text style={styles.timeText}>5:10 pm</Text>
        </View>
        <View style={styles.routeRow}>
          <Text style={styles.locationText}>North Craig + Bayard St</Text>
          <Text style={styles.timeText}>5:20 pm</Text>
        </View>

        {/* Walk Segment */}
        <Text style={styles.walkTitle}>🚶Walk</Text>
        <View style={styles.routeRow}>
          <Text style={styles.locationText}>5 minutes</Text>
          <Text style={styles.timeText}>5:20 pm</Text>
        </View>
        <View style={styles.routeRow}>
          <Text style={styles.locationText}>6343 Penn Ave</Text>
          <Text style={styles.timeText}>5:25 pm</Text>
        </View>
      </View>

      <View style={{ height: 50 }} />


    </ScrollView>
  );
}

/* ===================================================== */
/* STYLES */
/* ===================================================== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F4F4",
  },

  /* TOP SECTION */
topArea: {
  backgroundColor: "#74A878",
  paddingTop: 25,
  paddingBottom: 25,
  paddingHorizontal: 15,
},


  closeWrapper: {
    alignItems: "flex-end",
    paddingRight: 15,
    paddingTop: 10,
  },

closeBtn: {
  alignSelf: "flex-end",
  backgroundColor: "#E55353",
  width: 40,
  height: 40,
  borderRadius: 28,
  justifyContent: "center",
  alignItems: "center",
  marginBottom: 1,
},

closeX: {
  color: "white",
  fontSize: 15,
  marginBottom: 2,
},


  addressWrapper: {
    marginTop: -10,
    paddingHorizontal: 20,
  },

    addressContainer: {
      flex: 1,
      paddingRight: 10,
    },

    addressRow: {
      backgroundColor: "#2F4D1F",
      borderRadius: 25,
      paddingVertical: 12,
      paddingHorizontal: 16,
      flexDirection: "row",
      alignItems: "center",
      marginVertical: 6,
    },

  addressRowWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  greenDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#41C46A",
    marginRight: 8,
  },

  whiteDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "white",
    marginRight: 8,
  },

  addressText: {
    color: "white",
    fontSize: 16,
  },

swapWrapper: {
  width: 50,
  justifyContent: "center",
  alignItems: "center",
},

  swapIcon: {
    fontSize: 50,
    color: "white",
  },

  /* DEPART ROW */
  departRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 10,
  },

  departNowBtn: {
    backgroundColor: "#D8D8D8",
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
  },

  departNowText: {
    fontSize: 14,
    color: "#333",
  },

  refreshBtn: {
    marginLeft: 20,
    backgroundColor: "#D8D8D8",
    padding: 10,
    borderRadius: 20,
  },

  optionsLabel: {
    marginTop: 20,
    marginLeft: 20,
    fontSize: 18,
    fontWeight: "500",
  },

  /* OPTION CARD */
  optionCard: {
    backgroundColor: "#D0D0D0",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 12,
    padding: 15,
    borderWidth: 2,
    borderColor: "#555",
  },

  timeRange: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },

  segmentTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 6,
  },

  walkTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 10,
    marginBottom: 6,
  },

  routeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 3,
  },

  locationText: {
    fontSize: 14,
    color: "#222",
  },

  timeText: {
    fontSize: 14,
    color: "#222",
  },

  timeTextRed: {
    fontSize: 14,
    color: "red",
  },
});

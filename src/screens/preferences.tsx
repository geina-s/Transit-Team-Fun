import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function preferences() {
  const navigation = useNavigation();

  const [routePreference, setRoutePreference] = useState("Least expensive");

  const [bus, setBus] = useState(true);
  const [rail, setRail] = useState(true);
  const [bike, setBike] = useState(false);
  const [pogoh, setPogoh] = useState(true);
  const [rideshare, setRideshare] = useState(false);
  const [walking, setWalking] = useState(true);

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Preferences</Text>
        <View style={{ width: 25 }} />
      </View>

      {/* ROUTE PREFS */}
      <Text style={styles.sectionTitle}>Route Preferences</Text>

      {routeOption("Fastest route", routePreference, setRoutePreference)}
      {routeOption("Fewest transfers", routePreference, setRoutePreference)}
      {routeOption("Least walking", routePreference, setRoutePreference)}
      {routeOption("Least expensive", routePreference, setRoutePreference)}
      {routeOption("Avoids high-traffic areas", routePreference, setRoutePreference)}
      {routeOption("Least steep", routePreference, setRoutePreference)}

      <View style={styles.divider} />

      {/* TRANSIT TYPE PREFS */}
      <Text style={styles.sectionTitle}>Transit Type Preferences</Text>

      {toggleRow("🚌", "Bus", bus, () => setBus(!bus))}
      {toggleRow("🚆", "Train and Light Rail", rail, () => setRail(!rail))}
      {toggleRow("🚴", "Bike", bike, () => setBike(!bike))}
      {toggleRow("🚲", "Rentable Bike", pogoh, () => setPogoh(!pogoh))}
      {toggleRow("🚗", "Rideshare", rideshare, () => setRideshare(!rideshare))}
      {toggleRow("🚶", "Walking", walking, () => setWalking(!walking))}

      <View style={styles.divider} />

      {/* PERSONAL PREFS */}
      <Text style={styles.sectionTitle}>Personal Preferences</Text>

      {prefEditable("Maximum Walking Duration", "15 min")}
      {prefEditable("Walking Pace", "fast")}

    </View>
  );
}

/* --- Helper Components --- */

function routeOption(label, selectedValue, update) {
  const selected = selectedValue === label;

  return (
    <TouchableOpacity style={styles.row} onPress={() => update(label)}>
      <Text style={styles.rowText}>{label}</Text>

      {/* radio button far right */}
      <View style={styles.radioOuter}>
        {selected && <View style={styles.radioInner} />}
      </View>
    </TouchableOpacity>
  );
}

function toggleRow(icon, label, value, toggleFn) {
  return (
    <View style={styles.row}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={[styles.rowText, { flex: 1, marginLeft: 10 }]}>{label}</Text>

      <Switch
        value={value}
        onValueChange={toggleFn}
        trackColor={{ false: "#888", true: "#9EE7A8" }}
        thumbColor={value ? "#4CAF50" : "#f4f3f4"}
      />
    </View>
  );
}

function prefEditable(label, value) {
  return (
    <TouchableOpacity style={styles.row}>
      <Text style={styles.rowText}>{label}</Text>
      <View style={styles.prefRight}>
        <Text style={styles.valueText}>{value}</Text>
        <Text style={styles.editIcon}>✎</Text>
      </View>

    </TouchableOpacity>
  );
}

/* --- Styles --- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingBottom: 10,
  },

  header: {
    backgroundColor: "#D0CDCD",
    height: 55,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
  },

  backArrow: { fontSize: 26, color: "#000" },
  headerTitle: { fontSize: 20, fontWeight: "600", color: "#fff" },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "700",
    marginTop: 10,
    marginBottom: 5,
    paddingHorizontal: 15,
  },

 row: {
   flexDirection: "row",
   alignItems: "center",
   justifyContent: "space-between",
   paddingVertical: 6,
   paddingHorizontal: 15,
 },


rowText: {
  fontSize: 15,
  flex: 1,
},


  divider: {
    height: 1.5,
    backgroundColor: "#DDD",
    marginVertical: 10,
  },

radioOuter: {
  width: 22,
  height: 22,
  borderRadius: 11,
  borderWidth: 2,
  borderColor: "#444",
  justifyContent: "center",
  alignItems: "center",
  marginLeft: 10
},


  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#444",
  },

  icon: {
    fontSize: 24,
  },

  valueText: {
    fontSize: 15,
    marginRight: 5,
    color: "#444",
  },

  editIcon: {
    fontSize: 14,
    color: "#444",
  },

  prefRight: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    minWidth: 80,
  }

});

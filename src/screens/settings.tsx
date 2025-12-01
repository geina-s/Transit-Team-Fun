import React from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, TouchableOpacity} from "react-native";

export default function Settings({ navigation }) {
  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>

        <TouchableOpacity
          style={styles.headerArrow}
          onPress={() => navigation.goBack()}
        >
          <Text style={{ fontSize: 22 }}>←</Text>
        </TouchableOpacity>
      </View>


      {/* NOTIFICATIONS SECTION */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>

        <Pressable style={styles.item}>
          <Text style={styles.itemText}>Allow Push Messages</Text>
        </Pressable>

        <Pressable style={styles.item}>
          <Text style={styles.itemText}>Allow Location Access</Text>
        </Pressable>
      </View>

      <View style={styles.divider} />

      {/* ACCESSIBILITY SECTION */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Accessibility</Text>

        <Pressable style={styles.item}>
          <Text style={styles.itemText}>Dark Mode</Text>
        </Pressable>

        <Pressable style={styles.item}>
          <Text style={styles.itemText}>Large Text and Button Size</Text>
        </Pressable>

        <Pressable style={styles.item}>
          <Text style={styles.itemText}>Offline Maps</Text>
        </Pressable>
      </View>

      <View style={styles.divider} />

      {/* ACCOUNT SECTION */}
      <View style={styles.section}>
        <Pressable style={styles.item}>
          <Text style={styles.itemText}>My Account</Text>
        </Pressable>

        <Pressable style={styles.item}>
          <Text style={styles.itemText}>My Ticket Info</Text>
        </Pressable>

        <TouchableOpacity
          onPress={() => navigation.navigate("preferences")}
          style={styles.settingsRow}
        >
          <Text style={styles.settingsRowText}>Trip Plan Preferences</Text>
        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

header: {
  backgroundColor: "#D0CDCD",
  paddingVertical: 18,
  paddingHorizontal: 16,
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
},

headerTitle: {
  fontSize: 18,
  fontWeight: "600",
  color: "#fff",
},

headerArrow: {
  position: "absolute",
  left: 16,
  padding: 4,
},


  section: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 15,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
  },

  item: {
    paddingVertical: 8,
  },

  itemText: {
    fontSize: 16,
  },

  divider: {
    height: 2,
    backgroundColor: "#E0E0E0",
    marginVertical: 10,
    width: "100%",
  },
});

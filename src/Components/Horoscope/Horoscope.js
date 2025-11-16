import React from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Platform,
} from "react-native";
// Icons ke liye (ensure 'react-native-vector-icons' is installed)
import Icon from "react-native-vector-icons/Ionicons";

const MyClaimsScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      
      {/* Header Section */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Mere Claims</Text>
          <Text style={styles.subtitle}>Apne expense claims dekhen</Text>
        </View>
        <TouchableOpacity style={styles.newButton}>
          <Icon name="add-outline" size={18} color="#fff" />
          <Text style={styles.newButtonText}>Naya</Text>
        </TouchableOpacity>
      </View>

      {/* Empty State Section */}
      <View style={styles.emptyContainer}>
        <View style={styles.iconContainer}>
          <Icon name="document-text-outline" size={64} color="#CBD5E1" />
        </View>
        <Text style={styles.emptyText}>Abhi tak koi claim nahi hai</Text>
        <TouchableOpacity style={styles.createButton}>
          <Text style={styles.createButtonText}>Pehla Claim Banayein</Text>
        </TouchableOpacity>
      </View>

      {/* Note Section */}
      <View style={styles.noteContainer}>
        <Icon name="bulb-outline" size={20} color="#A162F7" />
        <Text style={styles.noteText}>
          <Text style={{ fontWeight: "700" }}>Note:</Text> Yeh demo version hai. Real app mein aap detailed claim forms bhar sakte hain.
        </Text>
      </View>
      
      {/* Spacer to push tabs to bottom */}

     
    </SafeAreaView>
  );
};

export default MyClaimsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    marginTop: 4,
  },
  newButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#A855F7", // Purple
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    shadowColor: "#A855F7",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  newButtonText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    marginTop: -50, // Pulls it up a bit
  },
  iconContainer: {
    backgroundColor: "#F3F4F6",
    padding: 30,
    borderRadius: 50,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#6B7280",
    marginBottom: 20,
  },
  createButton: {
    backgroundColor: "#A855F7", // Purple
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 8,
    elevation: 3,
  },
  createButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
  noteContainer: {
    backgroundColor: "#F3E8FF", // Light purple
    borderColor: "#E9D5FF",
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "flex-start",
    marginHorizontal: 20,
    marginBottom: 20,
  },
  noteText: {
    color: "#5B21B6", // Dark purple
    fontSize: 14,
    marginLeft: 10,
    lineHeight: 20,
    flex: 1, // To wrap text
  },
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  tabItem: {
    alignItems: "center",
  },
  tabItemActive: {
    // Styles for active tab
  },
  tabText: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 2,
  },
  tabTextActive: {
    color: "#A855F7", // Purple
    fontWeight: "600",
  },
});
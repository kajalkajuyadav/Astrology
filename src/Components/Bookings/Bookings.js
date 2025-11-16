import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Platform,
  ScrollView,
  Image, // Image component add kiya
} from "react-native";
// Icons ke liye (ensure 'react-native-vector-icons' is installed)
import Icon from "react-native-vector-icons/Ionicons"; // General icons
import MaterialIcon from "react-native-vector-icons/MaterialCommunityIcons"; // For briefcase, calendar, etc.

// --- YEH NAYA HELPER COMPONENT HAI ---
// Naye design ke liye (Label aur Value ek line mein)
const InfoRow = ({ label, value }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label.toUpperCase()}</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);
// --- CHANGE ENDS ---

const HRMSHubScreen = () => {
  const navigation = useNavigation()
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      
      {/* Header Section */}
      <View style={styles.header}>
        <MaterialIcon name="briefcase-outline" size={28} color="#6366F1" />
        <View style={styles.headerText}>
          <Text style={styles.title}>HRMS Hub</Text>
          <Text style={styles.subtitle}>Apni HR details aur services</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        {/* --- YEH POORA "MY PROFILE CARD" BADAL DIYA GAYA HAI --- */}
        <View style={[styles.card, styles.idCard]}>
          
          {/* Left Vertical Banner */}
          <View style={styles.idCardBanner}>
            <Text style={styles.bannerText}>MY PROFILE</Text>
          </View>
          
          {/* Right Content Area */}
          <View style={styles.idCardContent}>
            <Text style={styles.idCardCompany}>CanxInternational HRMS</Text>
            
            {/* Profile Picture */}
            <Image
              style={styles.profilePicture}
              source={{ uri: `https://placehold.co/100x100/EBF4FF/3B82F6?text=${"KY"[0]}` }} // Placeholder image
            />
            
            {/* Name and Title */}
            <Text style={styles.profileName}>kaju yadav</Text>
            <Text style={styles.profileTitle}>-</Text>
            
            {/* Separator */}
            <View style={styles.separator} />
            
            {/* Details */}
            <View style={styles.infoContainer}>
              <InfoRow label="ID #" value="-" />
              <InfoRow label="Email" value="kajuyadav7427@gmail.com" />
              <InfoRow label="Phone" value="-" />
              <InfoRow label="Manager" value="-" />
              <InfoRow label="HQ" value="-" />
            </View>
          </View>
        </View>
        {/* --- "MY PROFILE CARD" KA CHANGE YAHAN KHATAM HOTA HAI --- */}


        {/* Leave Application Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <MaterialIcon name="calendar-month-outline" size={24} color="#F97316" />
            <Text style={styles.cardTitle}>Leave Application</Text>
            <TouchableOpacity onPress={()=>navigation.navigate("LeaveApply")} style={styles.applyButton}>
              <Text style={styles.applyButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.emptyCardText}>Koi leave application nahi hai</Text>
        </View>

        {/* Salary Slips Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <MaterialIcon name="file-document-outline" size={24} color="#10B981" />
            <Text style={styles.cardTitle}>Salary Slips</Text>
          </View>
          
          {/* Salary Slip Item 1 */}
          <TouchableOpacity style={styles.slipItem}>
            <View style={styles.slipIconContainer}>
              <MaterialIcon name="file-document-outline" size={20} color="#10B981" />
            </View>
            <View style={styles.slipTextContainer}>
              <Text style={styles.slipTitle}>Salary Slip - November 2025</Text>
              <Text style={styles.slipSubtitle}>Generated on 01 Nov 2025</Text>
            </View>
            <Icon name="chevron-forward-outline" size={20} color="#9CA3AF" />
          </TouchableOpacity>
          
          {/* Salary Slip Item 2 */}
          <TouchableOpacity style={styles.slipItem}>
            <View style={styles.slipIconContainer}>
              <MaterialIcon name="file-document-outline" size={20} color="#10B981" />
            </View>
            <View style={styles.slipTextContainer}>
              <Text style={styles.slipTitle}>Salary Slip - October 2025</Text>
              <Text style={styles.slipSubtitle}>Generated on 01 Oct 2025</Text>
            </View>
            <Icon name="chevron-forward-outline" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default HRMSHubScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    marginTop: 30,
  },
  headerText: {
    marginLeft: 12,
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
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginLeft: 10,
  },

  // --- "MY PROFILE CARD" KE NAYE STYLES YAHAN SE HAIN ---
  idCard: {
    flexDirection: 'row',
    padding: 0, // Card ka default padding hataya
    overflow: 'hidden', // Taaki banner corners le sake
  },
  idCardBanner: {
    width: 50,
    backgroundColor: '#3B82F6', // Blue color
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  bannerText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '800',
    fontSize: 14,
    transform: [{ rotate: '-90deg' }],
    width: 150, // Rotated text ke liye width zaroori hai
    textAlign: 'center',
    letterSpacing: 1,
  },
  idCardContent: {
    flex: 1,
    padding: 16,
  },
  idCardCompany: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  profilePicture: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignSelf: 'center',
    marginVertical: 12,
    borderWidth: 3,
    borderColor: '#F3F4F6', // Light gray border
  },
  profileName: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    color: '#111827',
  },
  profileTitle: {
    fontSize: 15,
    color: '#3B82F6', // Blue color
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 16,
  },
  separator: {
    height: 1,
    backgroundColor: '#E5E7EB', // Light gray line
    marginVertical: 8,
  },
  infoContainer: {
    marginTop: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoLabel: {
    color: '#6B7280',
    fontSize: 13,
    fontWeight: '500',
  },
  infoValue: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'right',
    flexShrink: 1, // Taaki email jaisi lambi cheezein wrap ho jaayein
  },
  // --- NAYE STYLES YAHAN KHATAM HOTE HAIN ---

  // Baaki ke cards ke styles (Leave, Salary)
  applyButton: {
    marginLeft: 'auto', // Push to the right
    backgroundColor: "#F97316", // Orange
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  applyButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
  },
  emptyCardText: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 16,
    marginLeft: 10,
  },
  slipItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6", // Light gray
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
  },
  slipIconContainer: {
    backgroundColor: "#D1FAE5", // Light green
    borderRadius: 50,
    padding: 6,
  },
  slipTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  slipTitle: {
    fontSize: 15,
    fontWeight: "500",
    color: "#1F2937",
  },
  slipSubtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 2,
  },
});
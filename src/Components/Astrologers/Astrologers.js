import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Platform,
  ScrollView,
  TextInput,
  Alert, // Alert dikhane ke liye
} from "react-native";

// --- ZAROORI LIBRARIES ---
// Ab sirf picker ki zaroorat hai:
// npm install @react-native-picker/picker

import { Picker } from '@react-native-picker/picker'; // Asli dropdown ke liye
import Icon from "react-native-vector-icons/Ionicons";
import FontAwesomeIcon from "react-native-vector-icons/FontAwesome";

// --- Naya Entry Form Component ---
const ManualVisitEntryForm = () => {
  // Form states
  const [visitMaqsad, setVisitMaqsad] = useState("Payment Collection");
  const [clientName, setClientName] = useState("");
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentMode, setPaymentMode] = useState(null); // Iske liye bhi picker use kar sakte hain
  // uploadedPDF state hata diya gaya hai

  // handlePDFUpload aur removePDF functions hata diye gaye hain

  return (
    <ScrollView style={styles.formContainer} keyboardShouldPersistTaps="handled">
      <Text style={styles.formTitle}>Manual Visit Entry</Text>
      <Text style={styles.formSubtitle}>
        Agar aap check-in nahi the, toh yahan se manually visit add kar sakte hain.
      </Text>

      {/* --- VISIT KA MAQSAD (ASLI DROPDOWN) --- */}
      <Text style={styles.label}>Visit ka Maqsad</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={visitMaqsad}
          onValueChange={(itemValue, itemIndex) =>
            setVisitMaqsad(itemValue)
          }
          style={styles.picker}
        >
          <Picker.Item label="Payment Collection" value="Payment Collection" />
          <Picker.Item label="Order Visit" value="Order Visit" />
          <Picker.Item label="Other" value="Other" />
        </Picker>
      </View>

      {/* Client ka Naam */}
      <Text style={styles.label}>Client ka Naam</Text>
      <TextInput
        style={styles.textInput}
        placeholder="e.g. ABC Traders"
        placeholderTextColor="#9CA3AF"
        value={clientName}
        onChangeText={setClientName}
      />

      {/* --- Conditional Fields --- */}
      {/* Yeh fields ab sirf 'Payment Collection' par dikhenge */}
      {visitMaqsad === "Payment Collection" && (
        <>
          {/* Payment Amount */}
          <Text style={styles.label}>Payment Amount (₹)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="e.g. 5000"
            placeholderTextColor="#9CA3AF"
            keyboardType="numeric"
            value={paymentAmount}
            onChangeText={setPaymentAmount}
          />

          {/* Payment Mode (Yahan bhi Picker use kar sakte hain) */}
          <Text style={styles.label}>Payment Mode</Text>
          <View style={styles.dropdown}>
            <Text style={styles.dropdownPlaceholder}>Select mode</Text>
            <Icon name="chevron-down-outline" size={20} color="#6B7280" />
          </View>
          {/* Note: Payment mode ke liye bhi same Picker logic use karein */}

          {/* Upload Receipt wala section poora hata diya gaya hai */}

        </>
      )}

      {/* --- Action Buttons --- */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.cancelButton}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveText}>Visit Save Karein</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

// --- Main MyVisitsScreen ---
const MyVisitsScreen = () => {
  const [activeTab, setActiveTab] = useState("Naya Entry");

  const renderContent = () => {
    if (activeTab === "Payment") {
      return (
        <View style={styles.emptyContainer}>
          <FontAwesomeIcon name="dollar" size={64} color="#CBD5E1" />
          <Text style={styles.emptyText}>Koi payment visit nahi hai</Text>
        </View>
      );
    }
    if (activeTab === "Order") {
      return (
        <View style={styles.emptyContainer}>
          <Icon name="cart-outline" size={64} color="#CBD5E1" />
          <Text style={styles.emptyText}>Koi order visit nahi hai</Text>
        </View>
      );
    }
    if (activeTab === "Naya Entry") {
      return <ManualVisitEntryForm />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      
      <View style={styles.header}>
        <Icon name="location-outline" size={28} color="#06B6D4" />
        <View style={styles.headerText}>
          <Text style={styles.title}>Meri Visits</Text>
          <Text style={styles.subtitle}>Apni sari visits dekhen</Text>
        </View>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Payment' && styles.activeTab]}
          onPress={() => setActiveTab('Payment')}
        >
          <Text style={[styles.tabText, activeTab === 'Payment' && styles.activeTabText]}>
            Payment
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Order' && styles.activeTab]}
          onPress={() => setActiveTab('Order')}
        >
          <Text style={[styles.tabText, activeTab === 'Order' && styles.activeTabText]}>
            Order
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Naya Entry' && styles.activeTab]}
          onPress={() => setActiveTab('Naya Entry')}
        >
          <Text style={[styles.tabText, activeTab === 'Naya Entry' && styles.activeTabText]}>
            Naya Entry
          </Text>
        </TouchableOpacity>
      </View>

      {renderContent()}
      
    </SafeAreaView>
  );
};

export default MyVisitsScreen;

// --- STYLES ---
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
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#E5E7EB",
    borderRadius: 8,
    marginHorizontal: 20,
    padding: 4,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4B5563",
  },
  activeTabText: {
    color: "#111827",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
    minHeight: 300,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  emptyText: {
    fontSize: 16,
    color: "#6B7280",
    marginTop: 20,
  },
  formContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  formSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
    marginTop: 12,
  },
  textInput: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: "#111827",
  },
  // --- Picker / Dropdown Styles ---
  pickerContainer: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
  },
  picker: {
    height: 50,
    width: '100%',
    color: '#111827',
  },
  // Mock dropdown style (jo 'Payment Mode' mein use ho raha hai)
  dropdown: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  dropdownPlaceholder: {
    fontSize: 15,
    color: "#9CA3AF",
  },
  // --- Button Styles ---
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
    marginBottom: 20,
  },
  cancelButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    marginRight: 8,
  },
  cancelText: {
    color: "#374151",
    fontWeight: "600",
    fontSize: 15,
  },
  saveButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    backgroundColor: "#10B981",
    borderRadius: 8,
    marginLeft: 8,
  },
  saveText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
});
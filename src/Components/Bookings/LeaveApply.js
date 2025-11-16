import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Platform,
  FlatList, // ScrollView ki jagah FlatList
  Modal, // Modal ke liye
  TextInput, // Form inputs ke liye
  KeyboardAvoidingView, // Keyboard ko handle karne ke liye
  Pressable,
   // Modal ko band karne ke liye
   ScrollView
} from "react-native";
// Icons ke liye (ensure 'react-native-vector-icons' is installed)
import Icon from "react-native-vector-icons/Ionicons";
import MaterialIcon from "react-native-vector-icons/MaterialCommunityIcons";

// --- Mock Data (Aap isse baad mein API se la sakte hain) ---
const leaveRequestsData = [
  {
    id: "1", // FlatList ke liye ID string mein hona behtar hai
    type: "Earned Leave",
    startDate: "15 Nov 2025",
    endDate: "19 Nov 2025",
    duration: "5 days",
    reason: "Family function.",
    status: "Pending", // 'Pending', 'Approved', 'Rejected'
  },
  {
    id: "2",
    type: "Casual Leave",
    startDate: "22 Oct 2025",
    endDate: "22 Oct 2025",
    duration: "1 day",
    reason: "Personal work at bank.",
    status: "Approved",
  },
  {
    id: "3",
    type: "Sick Leave",
    startDate: "10 Sep 2025",
    endDate: "11 Sep 2025",
    duration: "2 days",
    reason: "Fever and cold.",
    status: "Rejected",
  },
];
// ----------------------------------------------------

// Helper component: Status ke liye rangin tag
const StatusTag = ({ status }) => {
  let style, text;
  if (status === "Approved") {
    style = styles.tagApproved;
    text = "APPROVED";
  } else if (status === "Rejected") {
    style = styles.tagRejected;
    text = "REJECTED";
  } else {
    style = styles.tagPending;
    text = "PENDING";
  }
  return (
    <View style={[styles.tag, style]}>
      <Text style={styles.tagText}>{text}</Text>
    </View>
  );
};

// Helper component: Upar ke summary cards
const SummaryCard = ({ title, count, icon, color }) => (
  <View style={[styles.summaryCard, { borderColor: color }]}>
    <View style={[styles.summaryIcon, { backgroundColor: `${color}20` }]}>
      <MaterialIcon name={icon} size={22} color={color} />
    </View>
    <View>
      <Text style={styles.summaryCount}>{count}</Text>
      <Text style={styles.summaryTitle}>{title}</Text>
    </View>
  </View>
);

// Helper component: FlatList ka har ek item (Leave Card)
// Humne .map() wale logic ko yahan move kar diya
const LeaveRequestCard = ({ item }) => (
  <View style={styles.card}>
    <View style={styles.cardTopRow}>
      <Text style={styles.leaveType}>{item.type}</Text>
      <StatusTag status={item.status} />
    </View>
    
    <View style={styles.dateRow}>
      <MaterialIcon name="calendar-range" size={16} color="#6B7280" />
      <Text style={styles.dateText}>
        {item.startDate} se {item.endDate}
      </Text>
      <Text style={styles.duration}>({item.duration})</Text>
    </View>
    
    <View style={styles.reasonRow}>
      <Text style={styles.reasonLabel}>Reason:</Text>
      <Text style={styles.reasonText}>{item.reason}</Text>
    </View>
  </View>
);


const LeaveManagementScreen = () => {
  const [leaveRequests, setLeaveRequests] = useState(leaveRequestsData);
  
  // --- NAYI STATE VARIABLES MODAL KE LIYE ---
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [leaveType, setLeaveType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  // ------------------------------------------

  // Summary counts calculate karein
  const pendingCount = leaveRequests.filter(r => r.status === 'Pending').length;
  const approvedCount = leaveRequests.filter(r => r.status === 'Approved').length;
  const rejectedCount = leaveRequests.filter(r => r.status === 'Rejected').length;

  // --- NAYA FUNCTION: LEAVE SUBMIT KARNE KE LIYE ---
  const handleAddLeave = () => {
    if (!leaveType || !startDate || !endDate || !reason) {
      alert("Please saari details bharein.");
      return;
    }

    // Nayi leave request banayein
    const newLeave = {
      id: String(Math.random()), // Mock ID
      type: leaveType,
      startDate: startDate,
      endDate: endDate,
      duration: "1 day", // Aap isse calculate kar sakte hain
      reason: reason,
      status: "Pending", // Nayi request hamesha Pending hoti hai
    };

    // Nayi request ko list mein sabse upar add karein
    setLeaveRequests([newLeave, ...leaveRequests]);

    // Modal band karein aur form clear karein
    setIsModalVisible(false);
    setLeaveType("");
    setStartDate("");
    setEndDate("");
    setReason("");
  };
  // ---------------------------------------------
  
  // --- NAYA COMPONENT: FLATLIST KA HEADER ---
  // Woh sabhi cheezein jo list se pehle aati hain
  const ListHeader = () => (
    <>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.title}>Leave Management</Text>
        <Text style={styles.subtitle}>Apni leaves ko manage karein</Text>
      </View>

      {/* --- Summary Cards --- */}
      <View style={styles.summaryContainer}>
        <SummaryCard title="Pending" count={pendingCount} icon="clock-outline" color="#F97316" />
        <SummaryCard title="Approved" count={approvedCount} icon="check" color="#10B981" />
        <SummaryCard title="Rejected" count={rejectedCount} icon="close" color="#DC2626" />
      </View>

      {/* --- List Header aur Add Button --- */}
      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>My Leave Requests</Text>
        {/* Add button ab modal kholega */}
        <TouchableOpacity style={styles.addButton} onPress={() => setIsModalVisible(true)}>
          <Icon name="add" size={16} color="#fff" />
          <Text style={styles.addButtonText}>Add Leave</Text>
        </TouchableOpacity>
      </View>
    </>
  );
  // ------------------------------------------

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      
      {/* --- SCROLLVIEW KI JAGAH AB FLATLIST --- */}
      <FlatList
        data={leaveRequests}
        renderItem={({ item }) => <LeaveRequestCard item={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.scrollContainer}
        ListHeaderComponent={ListHeader} // Upar waala component yahan daala
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aapne abhi tak koi leave request nahi ki hai.</Text>
        }
      />
      {/* --- FLATLIST KHATAM --- */}


      {/* --- YEH HAI NAYA BOTTOM SHEET MODAL --- */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => setIsModalVisible(false)}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          {/* Overlay (background ko dark karne ke liye) */}
          <Pressable style={styles.modalOverlay} onPress={() => setIsModalVisible(false)}>
            
            {/* Modal Content (neeche se upar aayega) */}
            {/* Pressable yahan taaki modal ke andar click karne se woh band na ho */}
            <Pressable style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Add Leave Request</Text>
                <TouchableOpacity onPress={() => setIsModalVisible(false)} style={styles.closeButton}>
                  <Icon name="close" size={24} color="#6B7280" />
                </TouchableOpacity>
              </View>
              
              <ScrollView>
                <TextInput
                  style={styles.input}
                  placeholder="Leave Type (e.g., Sick, Casual)"
                  value={leaveType}
                  onChangeText={setLeaveType}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Start Date (DD-MM-YYYY)"
                  value={startDate}
                  onChangeText={setStartDate}
                />
                <TextInput
                  style={styles.input}
                  placeholder="End Date (DD-MM-YYYY)"
                  value={endDate}
                  onChangeText={setEndDate}
                />
                <TextInput
                  style={[styles.input, styles.multilineInput]}
                  placeholder="Reason..."
                  multiline
                  numberOfLines={4}
                  value={reason}
                  onChangeText={setReason}
                />
                <TouchableOpacity style={styles.submitButton} onPress={handleAddLeave}>
                  <Text style={styles.submitButtonText}>Submit Request</Text>
                </TouchableOpacity>
              </ScrollView>

            </Pressable>
          </Pressable>
        </KeyboardAvoidingView>
      </Modal>
      {/* --- MODAL KHATAM --- */}

    </SafeAreaView>
  );
};

export default LeaveManagementScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginTop: 30,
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
    // ScrollView se paddingHorizontal hatakar yahan daala (FlatList ke liye)
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  // --- Summary Card Styles ---
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  summaryCard: {
    width: '32%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
  },
  summaryIcon: {
    padding: 6,
    borderRadius: 50,
    marginRight: 8,
  },
  summaryCount: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
  },
  summaryTitle: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  // --- List Header Styles ---
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 10,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#3B82F6', // Blue
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 2,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  // --- Leave Card Styles ---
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
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  leaveType: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F3F4F6', // Light gray
  },
  dateText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
    fontWeight: '500',
  },
  duration: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 4,
    fontStyle: 'italic',
  },
  reasonRow: {
    marginTop: 12,
  },
  reasonLabel: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 2,
  },
  reasonText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 15,
    color: '#6B7280',
    marginTop: 40,
  },
  // --- Tag Styles ---
  tag: {
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  tagText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  tagPending: {
    backgroundColor: '#F97316', // Orange
  },
  tagApproved: {
    backgroundColor: '#10B981', // Green
  },
  tagRejected: {
    backgroundColor: '#DC2626', // Red
  },
  
  // --- MODAL STYLES ---
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end', // Modal ko neeche rakhega
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%', // Modal ki max height
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingBottom: 10,
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  closeButton: {
    padding: 5,
  },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#111827',
    marginBottom: 12,
  },
  multilineInput: {
    height: 100,
    textAlignVertical: 'top', // Android ke liye
  },
  submitButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
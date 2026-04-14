import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TextInput,
  Pressable,
  useWindowDimensions,
  Modal,
  Alert,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Sidebar } from "../components/Sidebar";
import { MobileRoleMenu } from "../components/MobileRoleMenu";
import { Header } from "../components/Header";
import { GradientHero } from "../components/GradientHero";
import { MetricCard } from "../components/MetricCard";
import { Colors } from "../constants/colors";

export function HROfficerOffboardingScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const session = route.params?.session ?? {
    name: "HR Officer",
    email: "",
    role: "hr",
  };
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  // View Toggle
  const [showInitiateForm, setShowInitiateForm] = useState(false);

  // Form States
  const [offboardingType, setOffboardingType] = useState("Termination");
  const [employeeName, setEmployeeName] = useState("");
  const [department, setDepartment] = useState("");
  const [position, setPosition] = useState("");
  const [terminationDetails, setTerminationDetails] = useState("");
  const [lastWorkingDay, setLastWorkingDay] = useState("");
  const [reason, setReason] = useState("");

  // Data State
  const [requests, setRequests] = useState<any[]>([]);
  const [selectedChecklistItem, setSelectedChecklistItem] = useState<string | null>(null);
  const [isItemModalVisible, setIsItemModalVisible] = useState(false);

  // UI States
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [showReasonDropdown, setShowReasonDropdown] = useState(false);
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [viewDate, setViewDate] = useState(new Date());

  // Calendar Logic
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  const generateCalendarDays = () => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days = [];
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({ day: daysInPrevMonth - i, current: false, month: month - 1, year });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, current: true, month, year });
    }
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({ day: i, current: false, month: month + 1, year });
    }
    return days;
  };

  const handleDateSelect = (day: number, month: number, year: number) => {
    const date = new Date(year, month, day);
    const formatted = `${(date.getMonth() + 1).toString().padStart(2, "0")}/${date.getDate().toString().padStart(2, "0")}/${date.getFullYear()}`;
    setLastWorkingDay(formatted);
    setIsDatePickerVisible(false);
  };

  const isSelected = (day: number, month: number, year: number) => {
    if (!lastWorkingDay) return false;
    const parts = lastWorkingDay.split("/");
    if (parts.length !== 3) return false;
    const [m, d, y] = parts.map(Number);
    return d === day && m === (month + 1) && y === year;
  };

  const isFormComplete = employeeName && department && position && lastWorkingDay && reason;

  const handleInitiate = () => {
    Alert.alert(
      "Confirm Initiation",
      `Are you sure you want to initiate ${offboardingType.toLowerCase()} for ${employeeName}?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Proceed", 
          onPress: () => {
            const newRequest = {
              id: Date.now().toString(),
              name: employeeName,
              department: department,
              type: offboardingType,
              date: new Date().toISOString().split("T")[0],
              status: "Pending Review",
            };
            setRequests([...requests, newRequest]);
            Alert.alert("Success", "Offboarding process has been initiated.");
            setShowInitiateForm(false);
            // Reset form
            setEmployeeName("");
            setDepartment("");
            setPosition("");
            setTerminationDetails("");
            setLastWorkingDay("");
            setReason("");
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.layout}>
        {!isMobile && (
          <Sidebar
            role="hr"
            userName={session.name}
            email={session.email}
            activeScreen="Offboarding"
            navigation={navigation}
          />
        )}

        <View style={styles.mainContent}>
          {isMobile ? (
            <MobileRoleMenu
              role="hr"
              userName={session.name}
              email={session.email}
              activeScreen="Offboarding"
              navigation={navigation}
            />
          ) : (
            <Header role="hr" userName={session.name} />
          )}

          <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            {showInitiateForm ? (
              <View style={styles.formContainer}>
                {/* Form Header */}
                <View style={[styles.card, { marginTop: 0, paddingBottom: 10 }]}>
                  <View style={styles.formTitleRow}>
                    <Pressable onPress={() => setShowInitiateForm(false)} style={styles.backBtn}>
                      <Ionicons name="arrow-back" size={20} color="#64748B" />
                    </Pressable>
                    <View style={styles.titleWithIcon}>
                      <MaterialCommunityIcons name="account-remove-outline" size={20} color="#E11D48" />
                      <Text style={[styles.sectionTitle, { marginBottom: 0, marginLeft: 8 }]}>Initiate Offboarding</Text>
                    </View>
                  </View>
                </View>

                {/* Offboarding Type */}
                <View style={styles.card}>
                  <Text style={styles.inputLabel}>Offboarding Type</Text>
                  <Pressable
                    style={styles.dropdownTrigger}
                    onPress={() => setShowTypeDropdown(!showTypeDropdown)}
                  >
                    <Text style={styles.dropdownValue}>{offboardingType}</Text>
                    <Ionicons name={showTypeDropdown ? "chevron-up" : "chevron-down"} size={18} color="#64748B" />
                  </Pressable>
                  {showTypeDropdown && (
                    <View style={styles.dropdownMenu}>
                      {["Termination", "Resignation", "End of Contract"].map((t) => (
                        <Pressable
                          key={t}
                          style={styles.dropdownItem}
                          onPress={() => { setOffboardingType(t); setShowTypeDropdown(false); }}
                        >
                          <Text style={styles.dropdownItemText}>{t}</Text>
                        </Pressable>
                      ))}
                    </View>
                  )}
                </View>

                {/* Employee Info */}
                <View style={styles.card}>
                  <View style={styles.dualRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.inputLabel}>Employee Name</Text>
                      <TextInput
                        style={styles.formInput}
                        placeholder="John Doe"
                        placeholderTextColor="#94A3B8"
                        value={employeeName}
                        onChangeText={setEmployeeName}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.inputLabel}>Department</Text>
                      <TextInput
                        style={styles.formInput}
                        placeholder="Engineering"
                        placeholderTextColor="#94A3B8"
                        value={department}
                        onChangeText={setDepartment}
                      />
                    </View>
                  </View>
                  <View style={{ marginTop: 12 }}>
                    <Text style={styles.inputLabel}>Position</Text>
                    <TextInput
                      style={styles.formInput}
                      placeholder="Software Engineer"
                      placeholderTextColor="#94A3B8"
                      value={position}
                      onChangeText={setPosition}
                    />
                  </View>
                </View>

                {/* Termination Details */}
                <View style={styles.card}>
                  <Text style={styles.inputLabel}>Termination Details</Text>
                  <TextInput
                    style={styles.textArea}
                    placeholder="Enter termination details and reason..."
                    placeholderTextColor="#94A3B8"
                    multiline
                    numberOfLines={6}
                    value={terminationDetails}
                    onChangeText={setTerminationDetails}
                  />
                </View>

                {/* Date and Reason */}
                <View style={styles.card}>
                  <View style={styles.dualRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.inputLabel}>Last Working Day</Text>
                      <Pressable 
                        style={styles.formInputCustom}
                        onPress={() => setIsDatePickerVisible(true)}
                      >
                        <Text style={[styles.dropdownValue, !lastWorkingDay && { color: "#94A3B8" }]}>
                          {lastWorkingDay || "mm/dd/yyyy"}
                        </Text>
                        <Ionicons name="calendar-outline" size={18} color="#64748B" />
                      </Pressable>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.inputLabel}>Reason</Text>
                      <Pressable
                        style={styles.dropdownTrigger}
                        onPress={() => setShowReasonDropdown(!showReasonDropdown)}
                      >
                        <Text style={[styles.dropdownValue, !reason && { color: "#94A3B8" }]}>
                          {reason || "Select a reason"}
                        </Text>
                        <Ionicons name={showReasonDropdown ? "chevron-up" : "chevron-down"} size={18} color="#64748B" />
                      </Pressable>
                      {showReasonDropdown && (
                        <View style={styles.dropdownMenu}>
                          {["Performance Issues", "Policy Violation", "Redundancy", "Personal Reasons", "Other"].map((r) => (
                            <Pressable
                              key={r}
                              style={styles.dropdownItem}
                              onPress={() => { setReason(r); setShowReasonDropdown(false); }}
                            >
                              <Text style={styles.dropdownItemText}>{r}</Text>
                            </Pressable>
                          ))}
                        </View>
                      )}
                    </View>
                  </View>
                </View>

                {/* Submit Action */}
                <Pressable
                  style={[styles.initiateSubmitBtn, !isFormComplete && { opacity: 0.6 }]}
                  onPress={handleInitiate}
                  disabled={!isFormComplete}
                >
                  <MaterialCommunityIcons name="account-remove" size={20} color="#FFFFFF" />
                  <Text style={styles.initiateSubmitBtnText}>Initiate Termination</Text>
                </Pressable>
              </View>
            ) : (
              <>
                <GradientHero style={styles.hero}>
                  <View style={styles.heroContent}>
                    <View style={styles.heroTextContent}>
                      <Text style={styles.eyebrow}>HR Portal</Text>
                      <Text style={styles.title}>Offboarding Management</Text>
                      <Text style={styles.subtitle}>
                        Track and manage employee exit processes and final settlements.
                      </Text>
                    </View>
                    <Pressable 
                      style={styles.initiateBtn}
                      onPress={() => setShowInitiateForm(true)}
                    >
                      <Ionicons name="add" size={20} color="#0F172A" />
                      <Text style={styles.initiateBtnText}>Initiate Offboarding</Text>
                    </Pressable>
                  </View>
                </GradientHero>

                {/* Metrics Row */}
                <View style={[styles.metricsRow, isMobile && styles.metricsRowVertical]}>
                  <View style={styles.metricWrapper}>
                    <MetricCard
                      label="Total Offboarding"
                      value="0"
                      sub="Active cases"
                      icon={<Ionicons name="time-outline" size={20} color="#3B82F6" />}
                    />
                  </View>
                  <View style={styles.metricWrapper}>
                    <MetricCard
                      label="Completed"
                      value="0"
                      sub="All time"
                      icon={<Ionicons name="checkmark-circle-outline" size={20} color="#22C55E" />}
                    />
                  </View>
                  <View style={styles.metricWrapper}>
                    <MetricCard
                      label="Pending Review"
                      value={String(requests.length)}
                      sub="Require action"
                      icon={<Ionicons name="alert-circle-outline" size={20} color="#F59E0B" />}
                    />
                  </View>
                </View>

                {/* Incoming Requests */}
                <View style={styles.sectionCard}>
                  <Text style={styles.sectionTitle}>Incoming Offboarding Requests</Text>
                  {requests.length > 0 ? (
                    <View>
                      {requests.map((req) => (
                        <View key={req.id} style={styles.requestItem}>
                          <View style={{ flex: 2 }}>
                            <Text style={styles.reqName}>{req.name}</Text>
                            <Text style={styles.reqDept}>{req.department}</Text>
                          </View>
                          <View style={{ flex: 1.5, alignItems: "center" }}>
                            <View style={styles.typeBadge}>
                              <Text style={styles.typeBadgeText}>{req.type}</Text>
                            </View>
                            <Text style={styles.reqDate}>{req.date}</Text>
                          </View>
                          <View style={{ flex: 1.5, alignItems: "center" }}>
                            <View style={styles.statusBadgeAmber}>
                              <Text style={styles.statusBadgeTextAmber}>{req.status}</Text>
                            </View>
                          </View>
                          <View style={styles.actionIcons}>
                            <Pressable style={styles.iconBtnCheck}>
                              <Ionicons name="checkmark" size={16} color="#166534" />
                            </Pressable>
                            <Pressable style={styles.iconBtnClose}>
                              <Ionicons name="close" size={16} color="#991B1B" />
                            </Pressable>
                          </View>
                        </View>
                      ))}
                    </View>
                  ) : (
                    <View style={styles.emptyState}>
                      <Text style={styles.emptyStateText}>No pending requests</Text>
                    </View>
                  )}
                </View>

                {/* Management Row */}
                <View style={[styles.dualRow, isMobile && styles.verticalRow]}>
                  <View style={styles.halfCard}>
                    <View style={styles.cardHeader}>
                      <MaterialCommunityIcons name="key-outline" size={18} color="#F97316" style={{ marginRight: 8 }} />
                      <Text style={styles.sectionTitle}>System Access Revocation</Text>
                    </View>
                    <View style={styles.emptyStateSmall}>
                      <Text style={styles.emptyStateTextSmall}>Select an employee to manage access</Text>
                    </View>
                  </View>

                  <View style={styles.halfCard}>
                    <View style={styles.cardHeader}>
                      <MaterialCommunityIcons name="currency-usd" size={18} color="#22C55E" style={{ marginRight: 8 }} />
                      <Text style={styles.sectionTitle}>Final Pay</Text>
                    </View>
                    <View style={styles.emptyStateSmall}>
                      <Text style={styles.emptyStateTextSmall}>Accept offboarding to manage final pay</Text>
                    </View>
                  </View>
                </View>

                {/* Checklist Verification */}
                <View style={styles.sectionCard}>
                  <Text style={styles.sectionTitle}>Checklist Verification</Text>
                  {requests.length > 0 ? (
                    <View style={{ gap: 10 }}>
                      {[
                        "Company ID Card",
                        "Laptop Return",
                        "Knowledge Transfer Document",
                        "Exit Interview Scheduled",
                        "Access Card Return"
                      ].map((item, i) => (
                        <View key={i} style={styles.checkRow}>
                          <View style={{ flex: 1 }}>
                            <Text style={styles.checkEmpName}>{requests[0].name}</Text>
                            <Text style={styles.checkItemName}>{item}</Text>
                          </View>
                          <View style={styles.statusBadgeAmber}>
                            <Text style={styles.statusBadgeTextAmber}>Pending Review</Text>
                          </View>
                          <Pressable 
                            style={styles.viewBtn}
                            onPress={() => {
                              setSelectedChecklistItem(item);
                              setIsItemModalVisible(true);
                            }}
                          >
                            <Ionicons name="eye-outline" size={14} color="#0F172A" />
                            <Text style={styles.viewBtnText}>View</Text>
                          </Pressable>
                        </View>
                      ))}
                    </View>
                  ) : (
                    <View style={styles.emptyState}>
                      <Text style={styles.emptyStateText}>No checklist items to verify</Text>
                    </View>
                  )}
                </View>

                {/* Offboarding Overview */}
                <View style={styles.sectionCard}>
                  <Text style={styles.sectionTitle}>Offboarding Overview</Text>
                  <View style={styles.emptyState}>
                    <Text style={styles.emptyStateText}>No active offboarding cases</Text>
                  </View>
                </View>
              </>
            )}
          </ScrollView>
        </View>
      </View>

      {/* Checklist Item Details Modal */}
      <Modal
        transparent
        visible={isItemModalVisible}
        animationType="slide"
        onRequestClose={() => setIsItemModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.detailModal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Checklist Item Details</Text>
              <Pressable onPress={() => setIsItemModalVisible(false)}>
                <Ionicons name="close" size={24} color="#0F172A" />
              </Pressable>
            </View>

            <View style={styles.modalScroll}>
              {/* Employee Section */}
              <View style={styles.detailSection}>
                <Text style={styles.detailLabel}>Employee</Text>
                <Text style={styles.detailValue}>{requests[0]?.name || "John Doe"}</Text>
              </View>

              {/* Item Section */}
              <View style={styles.detailSection}>
                <Text style={styles.detailLabel}>Checklist Item</Text>
                <Text style={styles.detailValue}>{selectedChecklistItem || "Company ID Card"}</Text>
              </View>

              {/* Status Section */}
              <View style={styles.detailSection}>
                <Text style={styles.detailLabel}>Status</Text>
                <View style={styles.statusBadgeAmber}>
                  <Text style={styles.statusBadgeTextAmber}>Pending Review</Text>
                </View>
              </View>

              {/* Note Alert */}
              <View style={styles.noteAlert}>
                <Text style={styles.noteText}>
                  <Text style={{ fontWeight: "800" }}>Note:</Text> Employee has not yet submitted proof for this item.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* Date Picker Modal */}
      <Modal
        transparent
        visible={isDatePickerVisible}
        animationType="fade"
        onRequestClose={() => setIsDatePickerVisible(false)}
      >
        <Pressable 
          style={styles.calendarOverlay} 
          onPress={() => setIsDatePickerVisible(false)}
        >
          <View style={styles.calendarModal}>
            <View style={styles.calendarHeaderWrap}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                <Text style={styles.calendarMonthText}>{months[viewDate.getMonth()]}</Text>
                <Text style={styles.calendarYearText}>{viewDate.getFullYear()}</Text>
              </View>
              <View style={styles.calendarNav}>
                <Pressable onPress={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))}>
                  <Ionicons name="chevron-back" size={18} color="#64748B" />
                </Pressable>
                <Pressable onPress={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))}>
                  <Ionicons name="chevron-forward" size={18} color="#64748B" />
                </Pressable>
              </View>
            </View>
            <View style={styles.calendarWeekdays}>
              {daysOfWeek.map(d => <Text key={d} style={styles.weekdayText}>{d}</Text>)}
            </View>
            <View style={styles.calendarGrid}>
              {generateCalendarDays().map((item, idx) => {
                const active = isSelected(item.day, item.month, item.year);
                return (
                  <Pressable
                    key={idx}
                    style={[styles.calendarDay, !item.current && styles.calendarDayInactive, active && styles.calendarDayActive]}
                    onPress={() => handleDateSelect(item.day, item.month, item.year)}
                  >
                    <Text style={[styles.calendarDayText, !item.current && styles.calendarDayTextInactive, active && styles.calendarDayTextActive]}>
                      {item.day}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.bgApp,
  },
  layout: {
    flex: 1,
    flexDirection: "row",
  },
  mainContent: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  hero: {
    borderRadius: 20,
    marginBottom: 20,
  },
  heroContent: {
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 16,
  },
  heroTextContent: {
    flex: 1,
    minWidth: 200,
  },
  eyebrow: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 10,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
    marginTop: 4,
  },
  subtitle: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    marginTop: 6,
    lineHeight: 20,
  },
  initiateBtn: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  initiateBtnText: {
    color: "#0F172A",
    fontSize: 13,
    fontWeight: "800",
    marginLeft: 6,
  },
  metricsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  metricsRowVertical: {
    flexDirection: "column",
  },
  metricWrapper: {
    flex: 1,
  },
  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 20,
  },
  emptyState: {
    paddingVertical: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyStateText: {
    color: "#94A3B8",
    fontSize: 14,
    fontWeight: "600",
  },
  dualRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  verticalRow: {
    flexDirection: "column",
  },
  halfCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  emptyStateSmall: {
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyStateTextSmall: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },

  // Form Styles
  formContainer: {
    marginTop: 0,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 12,
  },
  formTitleRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  backBtn: {
    padding: 4,
    marginRight: 8,
  },
  titleWithIcon: {
    flexDirection: "row",
    alignItems: "center",
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: "800",
    color: "#64748B",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  formInput: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#0F172A",
  },
  formInputCustom: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textArea: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    color: "#0F172A",
    minHeight: 100,
    textAlignVertical: "top",
  },
  dropdownTrigger: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dropdownValue: {
    fontSize: 14,
    color: "#0F172A",
  },
  dropdownMenu: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    marginTop: 4,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  dropdownItemText: {
    fontSize: 13,
    color: "#0F172A",
  },
  initiateSubmitBtn: {
    backgroundColor: "#E11D48",
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 8,
    shadowColor: "#E11D48",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  initiateSubmitBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },

  // Calendar Styles
  calendarOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  calendarModal: {
    width: 300,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    elevation: 10,
  },
  calendarHeaderWrap: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  calendarMonthText: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
  calendarYearText: { fontSize: 16, fontWeight: "500", color: "#64748B", marginLeft: 4 },
  calendarNav: { flexDirection: "row", gap: 15 },
  calendarWeekdays: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  weekdayText: { width: 32, textAlign: "center", fontSize: 11, fontWeight: "700", color: "#94A3B8" },
  calendarGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  calendarDay: { width: 32, height: 32, alignItems: "center", justifyContent: "center", marginBottom: 6, borderRadius: 8 },
  calendarDayInactive: { opacity: 0.2 },
  calendarDayActive: { backgroundColor: "#0F172A" },
  calendarDayText: { fontSize: 13, fontWeight: "600", color: "#0F172A" },
  calendarDayTextActive: { color: "#FFFFFF" },

  // Dynamic Styles
  requestItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  reqName: { fontSize: 14, fontWeight: "700", color: "#0F172A" },
  reqDept: { fontSize: 11, color: "#64748B", marginTop: 2 },
  reqDate: { fontSize: 10, color: "#94A3B8", marginTop: 4 },
  typeBadge: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  typeBadgeText: { fontSize: 10, fontWeight: "600", color: "#64748B" },
  statusBadgeAmber: {
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#FDE68A",
  },
  statusBadgeTextAmber: { fontSize: 10, fontWeight: "700", color: "#B45309" },
  actionIcons: {
    flexDirection: "row",
    gap: 8,
    marginLeft: 8,
  },
  iconBtnCheck: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
  },
  iconBtnClose: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#FEE2E2",
    alignItems: "center",
    justifyContent: "center",
  },
  checkRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    gap: 10,
  },
  checkEmpName: { fontSize: 13, fontWeight: "700", color: "#0F172A" },
  checkItemName: { fontSize: 11, color: "#64748B", marginTop: 1 },
  viewBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  viewBtnText: { fontSize: 11, fontWeight: "700", color: "#0F172A" },

  // Detail Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  detailModal: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
  },
  modalScroll: {
    gap: 16,
  },
  detailSection: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  detailLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#94A3B8",
    textTransform: "uppercase",
    marginBottom: 6,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
  },
  noteAlert: {
    backgroundColor: "#FFFBEB",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FEF3C7",
    marginTop: 8,
  },
  noteText: {
    fontSize: 13,
    color: "#92400E",
    lineHeight: 18,
  },
});

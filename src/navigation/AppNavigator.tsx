import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { LoginScreen } from "../screens/LoginScreen";
import { SignUpScreen } from "../screens/SignUpScreen";
import { ForgotPasswordScreen } from "../screens/ForgotPasswordScreen";
import { EmployeeDashboardScreen } from "../screens/EmployeeDashboardScreen";
import { EmployeeTimekeepingScreen } from "../screens/EmployeeTimekeepingScreen";
import { EmployeeOffboardingScreen } from "../screens/EmployeeOffboardingScreen";
import { HROfficerDashboardScreen } from "../screens/HROfficerDashboardScreen";
import { HROfficerRecruitmentScreen } from "../screens/HROfficerRecruitmentScreen";
import { HROfficerTimekeepingScreen } from "../screens/HROfficerTimekeepingScreen";
import { HROfficerOffboardingScreen } from "../screens/HROfficerOffboardingScreen";
import { ManagerDashboardScreen } from "../screens/ManagerDashboardScreen";
import { ManagerTeamScreen } from "../screens/ManagerTeamScreen";
import { ManagerTimekeepingScreen } from "../screens/ManagerTimekeepingScreen";
import { ManagerOffboardingScreen } from "../screens/ManagerOffboardingScreen";
import { ApplicantDashboardScreen } from "../screens/ApplicantDashboardScreen";
import { ApplicantJobsScreen } from "../screens/ApplicantJobsScreen";
import { ApplicantApplicationsScreen } from "../screens/ApplicantApplicationsScreen";
import { SystemAdminDashboardScreen } from "../screens/SystemAdminDashboardScreen";
import { SystemAdminUsersScreen } from "../screens/SystemAdminUsersScreen";
import { SystemAdminBillingScreen } from "../screens/SystemAdminBillingScreen";
import { SystemAdminAuditLogsScreen } from "../screens/SystemAdminAuditLogsScreen";

type SessionParam = { session: { name: string; role: string; email: string } };

export type RootStackParamList = {
  Login: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;

  // Employee
  EmployeeDashboard: { session: any };
  EmployeeTimekeeping: { session: any };
  EmployeeOffboarding: { session: any };

  // Manager
  ManagerDashboard: { session: any };
  ManagerTeam: SessionParam;
  ManagerTimekeeping: SessionParam;
  ManagerOffboarding: SessionParam;

  // HR Officer
  HROfficerDashboard: SessionParam;
  HROfficerRecruitment: SessionParam;
  HROfficerTimekeeping: SessionParam;
  HROfficerOffboarding: SessionParam;

  // Applicant
  ApplicantDashboard: SessionParam;
  ApplicantJobs: SessionParam;
  ApplicantApplications: SessionParam;

  // System Admin / Admin
  SystemAdminDashboard: SessionParam;
  SystemAdminUsers: SessionParam;
  SystemAdminBilling: SessionParam;
  SystemAdminAuditLogs: SessionParam;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        id="root-stack"
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        {/* Auth */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />

        {/* Employee */}
        <Stack.Screen name="EmployeeDashboard" component={EmployeeDashboardScreen} />
        <Stack.Screen name="EmployeeTimekeeping" component={EmployeeTimekeepingScreen} />
        <Stack.Screen name="EmployeeOffboarding" component={EmployeeOffboardingScreen} />

        {/* Manager */}
        <Stack.Screen name="ManagerDashboard" component={ManagerDashboardScreen} />
        <Stack.Screen name="ManagerTeam" component={ManagerTeamScreen} />
        <Stack.Screen name="ManagerTimekeeping" component={ManagerTimekeepingScreen} />
        <Stack.Screen name="ManagerOffboarding" component={ManagerOffboardingScreen} />

        {/* HR Officer */}
        <Stack.Screen name="HROfficerDashboard" component={HROfficerDashboardScreen} />
        <Stack.Screen name="HROfficerRecruitment" component={HROfficerRecruitmentScreen} />
        <Stack.Screen name="HROfficerTimekeeping" component={HROfficerTimekeepingScreen} />
        <Stack.Screen name="HROfficerOffboarding" component={HROfficerOffboardingScreen} />

        {/* Applicant */}
        <Stack.Screen name="ApplicantDashboard" component={ApplicantDashboardScreen} />
        <Stack.Screen name="ApplicantJobs" component={ApplicantJobsScreen} />
        <Stack.Screen name="ApplicantApplications" component={ApplicantApplicationsScreen} />

        {/* System Admin */}
        <Stack.Screen name="SystemAdminDashboard" component={SystemAdminDashboardScreen} />
        <Stack.Screen name="SystemAdminUsers" component={SystemAdminUsersScreen} />
        <Stack.Screen name="SystemAdminBilling" component={SystemAdminBillingScreen} />
        <Stack.Screen name="SystemAdminAuditLogs" component={SystemAdminAuditLogsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

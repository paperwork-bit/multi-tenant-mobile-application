import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import {
  createDrawerNavigator,
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";

import { useSessionContext } from "../../context/SessionContext";
import { SubcontractorDashboard } from "../../screens/SubcontractorDashboard";
import { DashboardScreen } from "../../screens/DashboardScreen";
import { InspectorDashboard } from "../../screens/InspectorDashboard";
import { ModuleDetailScreen } from "../../screens/ModuleDetailScreen";
import { ModuleId, RetailerTeam, Session, UserRole } from "../../types/session";

export type DrawerParamList = {
  dashboard: undefined;
  "leads-crm": { moduleId: ModuleId };
  "site-visit": { moduleId: ModuleId };
  "subcontractor-site-visit": { moduleId: ModuleId };
  "project-management": { moduleId: ModuleId };
  rebate: { moduleId: ModuleId };
  installation: { moduleId: ModuleId };
  "on-field-calendar": { moduleId: ModuleId };
  inspection: { moduleId: ModuleId };
  billing: { moduleId: ModuleId };
  resources: { moduleId: ModuleId };
  approvals: { moduleId: ModuleId };
  payroll: { moduleId: ModuleId };
  attendance: { moduleId: ModuleId };
};

type DrawerItemConfig = {
  name: keyof DrawerParamList;
  label: string;
  icon: keyof typeof Feather.glyphMap;
  component: React.ComponentType<any>;
  params?: DrawerParamList[keyof DrawerParamList];
  roles: UserRole[];
  teams?: RetailerTeam[];
};

const Drawer = createDrawerNavigator<DrawerParamList>();

const retailerItems: DrawerItemConfig[] = [
  {
    name: "dashboard",
    label: "Dashboard",
    icon: "home",
    component: DashboardScreen,
    roles: ["retailer"],
  },
  {
    name: "leads-crm",
    label: "Leads CRM",
    icon: "users",
    component: ModuleDetailScreen,
    params: { moduleId: "leads-crm" },
    roles: ["retailer"],
    teams: ["sales"],
  },
  {
    name: "site-visit",
    label: "Site Visit",
    icon: "map-pin",
    component: ModuleDetailScreen,
    params: { moduleId: "site-visit" },
    roles: ["retailer"],
    teams: ["sales", "on-field", "project-management", "operations"],
  },
  {
    name: "subcontractor-site-visit",
    label: "Retailer Site Visit",
    icon: "clipboard",
    component: ModuleDetailScreen,
    params: { moduleId: "subcontractor-site-visit" },
    roles: ["retailer"],
    teams: ["on-field"],
  },
  {
    name: "project-management",
    label: "Project Management",
    icon: "calendar",
    component: ModuleDetailScreen,
    params: { moduleId: "project-management" },
    roles: ["retailer", "subcontractor"],
    teams: ["project-management", "operations"],
  },
  {
    name: "rebate",
    label: "Rebate & Compliance",
    icon: "file-text",
    component: ModuleDetailScreen,
    params: { moduleId: "rebate" },
    roles: ["retailer"],
    teams: ["project-management"],
  },
  {
    name: "installation",
    label: "Installation Day",
    icon: "tool",
    component: ModuleDetailScreen,
    params: { moduleId: "installation" },
    roles: ["retailer"],
    teams: ["on-field"],
  },
  {
    name: "on-field-calendar",
    label: "Field Calendar",
    icon: "clock",
    component: ModuleDetailScreen,
    params: { moduleId: "on-field-calendar" },
    roles: ["retailer"],
    teams: ["on-field"],
  },
  {
    name: "inspection",
    label: "Inspection & Grid",
    icon: "shield",
    component: ModuleDetailScreen,
    params: { moduleId: "inspection" },
    roles: ["retailer", "inspector"],
    teams: ["project-management", "operations"],
  },
  {
    name: "billing",
    label: "Billing & Payments",
    icon: "dollar-sign",
    component: ModuleDetailScreen,
    params: { moduleId: "billing" },
    roles: ["retailer"],
    teams: ["operations"],
  },
  {
    name: "resources",
    label: "Resource Management",
    icon: "layers",
    component: ModuleDetailScreen,
    params: { moduleId: "resources" },
    roles: ["retailer"],
    teams: ["operations"],
  },
  {
    name: "approvals",
    label: "Approvals",
    icon: "check-square",
    component: ModuleDetailScreen,
    params: { moduleId: "approvals" },
    roles: ["retailer"],
    teams: ["operations"],
  },
  {
    name: "payroll",
    label: "Payroll",
    icon: "credit-card",
    component: ModuleDetailScreen,
    params: { moduleId: "payroll" },
    roles: ["retailer"],
    teams: ["operations"],
  },
  {
    name: "attendance",
    label: "Attendance",
    icon: "user-check",
    component: ModuleDetailScreen,
    params: { moduleId: "attendance" },
    roles: ["retailer"],
    teams: ["sales", "on-field", "project-management", "operations"],
  },
];

const subcontractorItems: DrawerItemConfig[] = [
  {
    name: "dashboard",
    label: "My Jobs",
    icon: "briefcase",
    component: SubcontractorDashboard,
    roles: ["subcontractor"],
  },
  {
    name: "project-management",
    label: "Schedule",
    icon: "calendar",
    component: ModuleDetailScreen,
    params: { moduleId: "project-management" },
    roles: ["subcontractor"],
  },
];

const inspectorItems: DrawerItemConfig[] = [
  {
    name: "dashboard",
    label: "Inspections",
    icon: "check-circle",
    component: InspectorDashboard,
    roles: ["inspector"],
  },
  {
    name: "inspection",
    label: "Grid queue",
    icon: "shield",
    component: ModuleDetailScreen,
    params: { moduleId: "inspection" },
    roles: ["inspector"],
  },
];

const allItems = [...retailerItems, ...subcontractorItems, ...inspectorItems];

const getDrawerItems = (session: Session | null): DrawerItemConfig[] => {
  if (!session) {
    return [];
  }
  return allItems.filter((item) => {
    if (!item.roles.includes(session.userRole)) {
      return false;
    }
    if (session.userRole === "retailer" && item.teams) {
      return session.retailerTeam ? item.teams.includes(session.retailerTeam) : false;
    }
    return true;
  });
};

const DrawerContent = (props: DrawerContentComponentProps) => {
  const { session, logout } = useSessionContext();
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
      <View style={styles.drawerHeader}>
        <Text style={styles.drawerTitle}>xTechs Renewables</Text>
        {session ? (
          <>
            <Text style={styles.drawerEmail}>{session.userEmail}</Text>
            <Text style={styles.drawerRole}>
              {session.userRole}
              {session.retailerTeam ? ` · ${session.retailerTeam}` : ""}
            </Text>
          </>
        ) : null}
      </View>
      <DrawerItemList {...props} />
      <View style={styles.drawerFooter}>
        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Feather name="log-out" size={18} color="#b91c1c" />
          <Text style={styles.logoutText}>Sign out</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
};

export const MainDrawerNavigator = () => {
  const { session } = useSessionContext();
  if (!session) {
    return null;
  }

  const items = getDrawerItems(session);

  return (
    <Drawer.Navigator
      key={`${session.userRole}-${session.retailerTeam ?? "na"}`}
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: "#ffffff" },
        headerTintColor: "#0f172a",
        sceneContainerStyle: { backgroundColor: "#f8fafc" },
      }}
    >
      {items.map((item) => (
        <Drawer.Screen
          key={item.name}
          name={item.name}
          component={item.component}
          initialParams={item.params}
          options={{
            title: item.label,
            drawerIcon: ({ color, size }) => <Feather name={item.icon} color={color} size={size} />,
          }}
        />
      ))}
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  drawerHeader: {
    paddingHorizontal: 16,
    paddingTop: 30,
    paddingBottom: 20,
    borderBottomColor: "#e2e8f0",
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  drawerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
  },
  drawerEmail: {
    fontSize: 14,
    color: "#475467",
    marginTop: 6,
  },
  drawerRole: {
    fontSize: 13,
    color: "#0ea5e9",
    marginTop: 4,
    textTransform: "capitalize",
  },
  drawerFooter: {
    marginTop: "auto",
    padding: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#e2e8f0",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  logoutText: {
    color: "#b91c1c",
    fontWeight: "600",
  },
});


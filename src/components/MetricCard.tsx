import React from "react";
import { View, Text } from "react-native";
import { Colors } from "../constants/colors";

type Props = {
  label: string;
  value: string;
  sub: string;
  trend?: string;
  alert?: boolean;
  icon?: any;
};

export const MetricCard = ({ label, value, sub, trend, alert = false, icon }: Props) => {
  return (
    <View 
      className="flex-1 bg-white p-4 min-h-[128px]" 
      style={{ borderRadius: 16, borderWidth: 1, borderColor: "#E2E8F0", shadowColor: "rgba(0,0,0,0.05)", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 8, elevation: 2 }}
    >
      <View className="flex-row justify-between items-center mb-4">
        <View className="flex-row items-center flex-1 pr-2">
          <Text style={{ color: Colors.textPlaceholder }} className="text-[10px] font-bold uppercase tracking-widest mr-1.5">
            {label}
          </Text>
          {icon && (
            <View style={{ translateY: -1 }}>
              {React.cloneElement(icon, { size: 12 })}
            </View>
          )}
        </View>

        {trend && (
          <View
            style={{ backgroundColor: alert ? Colors.dangerLight : Colors.bgSubtle }}
            className="rounded-lg px-2 py-1"
          >
            <Text
              style={{ color: alert ? Colors.dangerText : Colors.textMuted }}
              className="text-[9px] font-bold uppercase"
            >
              {trend}
            </Text>
          </View>
        )}
      </View>

      <Text style={{ color: Colors.textPrimary }} className="text-3xl font-bold mb-1">
        {value}
      </Text>
      <Text style={{ color: Colors.textMuted }} className="text-xs font-medium">
        {sub}
      </Text>
    </View>
  );
};

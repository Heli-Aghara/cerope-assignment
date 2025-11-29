import React, { useState } from "react";
import {
  View,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../components/Navbar";
import { LinearGradient } from "expo-linear-gradient";
import { Feather, Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  const [msg, setMsg] = useState("");
  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* FIXED NAVBAR */}
      <View className="absolute top-8 left-0 right-0 z-50">
        <Navbar onMenuPress={() => {}} onProfilePress={() => {}} />
      </View>

      {/* SCROLLABLE CONTENT */}
      <ScrollView
        className="flex-1 bg-gray-300"
        contentContainerStyle={{
          paddingTop: 80, // space for the navbar + safe area
          paddingBottom: 20,
          paddingHorizontal: 10,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* CHAT INPUT */}
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          {/* CHAT INPUT BOX */}
          <View className="w-full px-2 mb-4">
            <View className="bg-white rounded-full flex-row items-center px-4 py-0.5 border border-gray-200 shadow-md">
              <TextInput
                placeholder="Ask stylebot"
                placeholderTextColor="#9ca3af"
                className="flex-1 text-base"
              />

              <Feather
                name="clock"
                size={20}
                color="#9ca3af"
                className="mr-3"
              />
              <Ionicons name="camera-outline" size={22} color="#9ca3af" />
            </View>
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
    </SafeAreaView>
  );
}

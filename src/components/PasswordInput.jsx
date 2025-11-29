import { useState } from "react";
import { View, TextInput, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function PasswordInput({
  placeholder = "Password",
  value,
  onChangeText,
  className = "",
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View className={`relative w-full ${className}`}>
      <TextInput
        secureTextEntry={!showPassword}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        className="border border-gray-300 rounded-lg px-4 pr-12 py-3 text-base"
      />

      <TouchableOpacity
        onPress={() => setShowPassword(!showPassword)}
        className="absolute right-4 top-1/2 -translate-y-1/2"
      >
        <Ionicons
          name={showPassword ? "eye-off" : "eye"}
          size={22}
          className="text-gray-500"
        />
      </TouchableOpacity>
    </View>
  );
}

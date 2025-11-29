import { TextInput } from "react-native";

export default function EmailInput({
  value,
  onChangeText,
  placeholder = "Email Address",
  className = "",
  ...rest
}) {
  return (
    <TextInput
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      autoCapitalize="none"
      keyboardType="email-address"
      className={`border border-gray-300 p-3 rounded-xl text-sm ${className}`}
      {...rest}
    />
  );
}

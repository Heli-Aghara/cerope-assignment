import { Pressable, Text } from "react-native";

export default function PrimaryButton({
  title,
  onPress,
  className = "",
  textClassName = "",
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`bg-gray-800 py-3 rounded-full items-center mt-4 ${className}`}
    >
      <Text className={`text-white text-base font-semibold ${textClassName}`}>
        {title}
      </Text>
    </Pressable>
  );
}

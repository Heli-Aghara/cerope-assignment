import { SafeAreaView, View, Pressable, Image } from "react-native";
import { Ionicons, FontAwesome } from "@expo/vector-icons";

export default function Navbar({ onMenuPress, onProfilePress }) {
  return (
    <SafeAreaView className="bg-white w-full z-50">
      <View
        className="
          w-full 
          h-20 
          flex-row 
          items-center 
          justify-between 
          px-4 
          bg-white 
          shadow-sm
        "
      >
        {/* Left: Hamburger icon */}
        <Pressable onPress={onMenuPress}>
          <Ionicons name="menu" size={28} color="black" />
        </Pressable>

        {/* Right side icons */}
        <View className="flex-row items-center gap-4">
          {/* Star icon */}
          <FontAwesome name="star" size={35} color="#facc15" />

          {/* Profile image */}
          <Pressable onPress={onProfilePress}>
            <Image
              source={{ uri: "https://i.pravatar.cc/100" }}
              className="w-10 h-10 rounded-full"
            />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

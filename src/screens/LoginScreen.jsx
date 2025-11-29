import { View, Text, Pressable, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";
import { FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Path } from "react-native-svg";
import * as Font from "expo-font";
import PasswordInput from "../components/PasswordInput";
import EmailInput from "../components/EmailInput";
import PrimaryButton from "../components/PrimaryButton";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    async function loadFonts() {
      await Font.loadAsync({
        // "SFProText-Regular": require("../assets/fonts/._SF-Pro-Text-Regular.otf"),
        "SFProText-Regular": require("../../assets/fonts/._SF-Pro-Text-Regular.otf"),
      });
      setFontsLoaded(true);
    }
    loadFonts();
  }, []);

  if (!fontsLoaded) return null;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }}
        showsVerticalScrollIndicator={true}
      >
        {/* TOP GRADIENT SECTION */}
        <LinearGradient
          colors={["#FD90D1", "#78ACF9"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="h-1/3 rounded-b-2xl overflow-hidden justify-center items-center"
        >
          <View className="flex gap-1 pb-8 mb-5">
            <Svg width="146" height="65" viewBox="0 0 146 65" fill="none">
              <Path
                d="M59.7772 41.083C52.1335 24.3251 37.9236 11.6693 20.0337 6.94847C14.2973 5.45977 8.36074 4.71724 2.48966 4.91015L4.90652 2.40958C5.27051 10.3881 7.17051 18.2684 10.7048 25.4243C17.5768 38.9791 30.4728 51.573 45.1013 56.3375C50.6667 58.0192 56.4431 58.3577 61.6736 55.9481C66.5255 53.6987 69.6958 49.2289 72.3201 44.6464C77.3722 35.5322 81.1613 25.1513 88.1607 17.0272C89.5985 15.3711 91.2619 13.6421 92.9362 12.2226C99.7719 6.2933 108.686 2.91188 117.676 2.32586C127.242 1.61609 136.651 3.77816 145.543 6.95939L145.357 9.10689C144.032 23.0439 137.834 36.5149 127.675 46.1897C114.95 58.5033 96.092 63.7046 78.8791 60.3923C90.2027 61.3569 101.81 59.1038 111.802 53.695C128.257 44.7738 138.671 27.2625 139.759 8.71015L141.688 11.5784C124.526 6.21686 105.679 6.7046 93.4312 21.4751C85.3726 31.1353 82.3115 43.6017 74.8571 53.786C72.4148 57.0291 69.1789 60.0793 65.4772 61.9466C65.004 62.2305 64.3052 62.4853 63.8102 62.7109L62.9657 63.0676L62.0994 63.3479C53.6586 66.1906 44.4717 64.1159 36.7916 60.396C28.8967 56.5086 21.992 50.8523 16.19 44.2824C11.8914 39.3467 8.16418 33.887 5.45614 27.9103C1.40499 19.1347 -0.171065 9.51092 0.0145676 0L2.44598 0.0291194C13.9224 0.207472 25.3588 3.46878 35.0517 9.62376C46.5573 16.8561 55.4567 28.2452 59.7772 41.083Z"
                fill="black"
              />
            </Svg>
            <Text className="text-2xl text-center">Cerope</Text>
          </View>
        </LinearGradient>

        {/* FORM CARD (Scrollable now) */}
        <View className="w-11/12 self-center mt-[-60] rounded-3xl overflow-hidden shadow-lg">
          {/* Background image */}
          <Image
            source={require("../../assets/images/stylish-couple-without-bg.png")}
            className="absolute w-full h-full"
            resizeMode="cover"
          />

          {/* White transparent overlay */}
          <View className="bg-white/90 p-6">
            <Text className="text-xl font-bold text-center mb-2">
              Welcome Back to Cerope!
            </Text>
            <Text className="text-gray-500 text-center mb-4">
              Your personalized fashion journey awaits.
            </Text>

            <View className="flex-1 justify-center gap-4">
              {/* Email & Password Inputs */}
              <EmailInput value={email} onChangeText={setEmail} />
              <PasswordInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
              />

              {/* Remember me & Forgot Password */}
              <View className="w-full mt-2 flex-col items-center justify-center gap-1 sm:flex-row sm:justify-between sm:items-center sm:gap-0">
                <Pressable onPress={onForgotPress} className="mb-2 sm:mb-0">
                  <Text className="text-sm text-blue-600 font-semibold">
                    Forgot Password?
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => setRemember(!remember)}
                  className="flex-row items-center gap-2"
                >
                  <View
                    className={`w-5 h-5 rounded-md border ${remember ? "border-black bg-white" : "border-gray-400 bg-white"} items-center justify-center`}
                  >
                    {remember && (
                      <Text className="text-black text-sm leading-none -mt-0.5">
                        ✔
                      </Text>
                    )}
                  </View>
                  <Text className="text-sm text-gray-700">Remember me</Text>
                </Pressable>
              </View>

              {/* Login button */}
              <PrimaryButton title="Login" onPress={handleLogin} />

              {/* OR divider */}
              <View className="flex-row items-center my-1">
                <View className="flex-1 h-[2px] bg-gray-400" />
                <Text className="mx-3 text-gray-700 font-semibold">OR</Text>
                <View className="flex-1 h-[2px] bg-gray-400" />
              </View>

              {/* Google login */}
              <View className="flex-1 justify-center items-center">
                <Pressable
                  className="flex-row items-center bg-transparent px-10 py-3 rounded-lg border border-black"
                  android_ripple={{ color: "#FFF" }}
                  onPress={() => console.log("Login with Google")}
                >
                  <FontAwesome name="google" size={20} color="black" />
                  <Text className="text-black text-base font-bold ml-3">
                    Google
                  </Text>
                </Pressable>
              </View>

              {/* Sign up link */}
              <View className="flex-row items-center justify-center mt-4">
                <Text className="text-sm text-gray-700">
                  Don't have an account?{" "}
                </Text>
                <Pressable onPress={() => navigation.navigate("Register")}>
                  <Text className="text-sm text-blue-600 font-semibold">
                    Sign Up
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function handleLogin() {}
function onForgotPress() {}

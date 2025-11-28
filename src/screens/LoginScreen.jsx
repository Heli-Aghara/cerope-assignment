import { View, Text, Button } from "react-native";

export default function LoginScreen({ navigation }) {
  return (
    <View>
      <Text>Login Screen</Text>
      <Button
        title="Go to Register"
        onPress={() => navigation.navigate("Register")}
      />
      <Button title="Go to Home" onPress={() => navigation.replace("Home")} />
    </View>
  );
}

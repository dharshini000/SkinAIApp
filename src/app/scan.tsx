import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Image, Text, View } from "react-native";

export default function ScanScreen() {
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync();
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const analyzeSkin = async () => {
    const scanResult = {
      score: 89,
      acne: "Mild",
      darkCircles: "Moderate",
      date: new Date().toLocaleString(),
    };

    const existingData = await AsyncStorage.getItem("scanHistory");
    const history = existingData ? JSON.parse(existingData) : [];
    history.push(scanResult);
    await AsyncStorage.setItem("scanHistory", JSON.stringify(history));

    alert(`Skin Score: 89/100\nAcne: Mild\nDark Circles: Moderate`);
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#F7F8FC" }}>
      <Text style={{ fontSize: 35, fontWeight: "bold", marginBottom: 20 }}>Skin Scan</Text>

      <button onClick={pickImage}>UPLOAD FACE IMAGE</button>

      {image && (
        <>
          <Image
            source={{ uri: image }}
            style={{ width: 260, height: 260, marginTop: 25, borderRadius: 25 }}
          />
          <button style={{ marginTop: 20 }} onClick={analyzeSkin}>
            ANALYZE SKIN
          </button>
        </>
      )}
    </View>
  );
}
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

export default function HistoryScreen() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const data = await AsyncStorage.getItem("scanHistory");
    if (data) setHistory(JSON.parse(data));
  };

  return (
    <ScrollView style={{ padding: 20, backgroundColor: "#F7F8FC" }}>
      <Text style={{ fontSize: 30, fontWeight: "bold", marginBottom: 20 }}>
        Scan History
      </Text>

      {history.length === 0 ? (
        <Text>No scans yet</Text>
      ) : (
        history.map((item, index) => (
          <View
            key={index}
            style={{
              backgroundColor: "white",
              padding: 20,
              marginBottom: 15,
              borderRadius: 18,
            }}
          >
            <Text>Score: {item.score}</Text>
            <Text>Acne: {item.acne}</Text>
            <Text>Dark Circles: {item.darkCircles}</Text>
            <Text>{item.date}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}
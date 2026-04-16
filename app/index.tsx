import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { getCurrentWeather } from "../services/weatherApi";
import WeatherCard from "../components/WeatherCard";
import { theme } from "../constants/theme";

export default function HomeScreen() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const currentTheme = darkMode ? theme.dark : theme.light;

  const fetchWeather = async () => {
    try {
      setLoading(true);
      const data = await getCurrentWeather(city);
      setWeather(data);
    } catch (error) {
      console.log("Error fetching weather:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      
      <Text style={[styles.title, { color: currentTheme.text }]}>
        Weather App 🌦️
      </Text>

      <TouchableOpacity
  onPress={() => setDarkMode(!darkMode)}
  style={{
    alignSelf: "flex-start",
    marginBottom: 10,
    padding: 10,
    borderRadius: 20,
    backgroundColor: currentTheme.card,
  }}
>
  <Ionicons
    name={darkMode ? "sunny" : "moon"}
    size={24}
    color={currentTheme.primary}
  />
</TouchableOpacity>

      <TextInput
        placeholder="Enter city..."
        placeholderTextColor="#f8d8d8"
        value={city}
        onChangeText={setCity}
        style={[
          styles.input,
          { backgroundColor:"#ffffff"},
        ]}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={fetchWeather} >

        <Text style={styles.buttonText}>Search</Text>
      </TouchableOpacity>
      {loading && <ActivityIndicator size="large" color="#4A90E2" />}
      {weather && <WeatherCard weather={weather} theme={currentTheme} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#4A90E2",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
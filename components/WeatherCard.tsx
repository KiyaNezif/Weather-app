import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function WeatherCard({ weather, theme }: any) {
  return (
    <View style={[styles.card, { backgroundColor: theme.card }]}>
      <Text style={[styles.temp, { color: theme.text }]}>
        {Math.round(weather.main.temp)}°C
      </Text>

      <Text style={[styles.desc, { color: theme.text }]}>
        {weather.weather[0].description}
      </Text>

      <Text style={[styles.extra, { color: theme.text }]}>
        Humidity: {weather.main.humidity}%
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    padding: 25,
    borderRadius: 25,

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  temp: {
    fontSize: 48,
    fontWeight: "bold",
  },
  desc: {
    fontSize: 18,
    marginTop: 5,
    textTransform: "capitalize",
  },
  extra: {
    marginTop: 10,
    fontSize: 14,
    opacity: 0.8,
  },
});
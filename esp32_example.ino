// esp32_example.ino
// Example ESP32 Arduino code to send health sensor data via HTTP POST to Flask server
// This code assumes you have sensors connected to ESP32:
// - Heart rate sensor (e.g., MAX30100 or similar)
// - Temperature sensor (e.g., DS18B20 or MLX90614)
// - SpO2 sensor (usually part of pulse oximeter with heart rate sensor)

// Include necessary libraries
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

// WiFi credentials
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

// Server details
const char* serverUrl = "http://YOUR_SERVER_IP:5000/api/data";  // Replace with your Flask server IP

// Sensor pins (adjust according to your setup)
// For demonstration, we'll use analog pins and generate sample data
// In real implementation, replace with actual sensor readings

#define HEART_RATE_PIN 34
#define TEMPERATURE_PIN 35
#define SPO2_PIN 32

// Timing
unsigned long lastSendTime = 0;
const unsigned long sendInterval = 10000;  // Send data every 10 seconds

void setup() {
  Serial.begin(115200);

  // Connect to WiFi
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nConnected to WiFi");
  Serial.print("IP Address: ");
  Serial.println(WiFi.localIP());

  // Initialize sensor pins
  pinMode(HEART_RATE_PIN, INPUT);
  pinMode(TEMPERATURE_PIN, INPUT);
  pinMode(SPO2_PIN, INPUT);
}

void loop() {
  // Check if it's time to send data
  if (millis() - lastSendTime >= sendInterval) {
    sendHealthData();
    lastSendTime = millis();
  }

  // Add other tasks here if needed
  delay(1000);
}

void sendHealthData() {
  // Read sensor values
  // In real implementation, read from actual sensors
  // For demo, we'll generate sample values

  float heartRate = readHeartRate();
  float temperature = readTemperature();
  float spo2 = readSpO2();

  // Create JSON payload
  StaticJsonDocument<200> doc;
  doc["heart_rate"] = heartRate;
  doc["temperature"] = temperature;
  doc["spo2"] = spo2;

  String jsonString;
  serializeJson(doc, jsonString);

  // Send HTTP POST request
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");

    Serial.println("Sending data to server...");
    Serial.println(jsonString);

    int httpResponseCode = http.POST(jsonString);

    if (httpResponseCode > 0) {
      String response = http.getString();
      Serial.println("Response code: " + String(httpResponseCode));
      Serial.println("Response: " + response);
    } else {
      Serial.println("Error sending POST request");
      Serial.println("Error code: " + String(httpResponseCode));
    }

    http.end();
  } else {
    Serial.println("WiFi not connected");
  }
}

// Sensor reading functions
// Replace these with actual sensor implementations

float readHeartRate() {
  // Simulate heart rate reading (60-100 BPM)
  // Replace with actual sensor code
  int analogValue = analogRead(HEART_RATE_PIN);
  float heartRate = map(analogValue, 0, 4095, 60, 100) + random(-5, 6);
  return heartRate;
}

float readTemperature() {
  // Simulate temperature reading (36.0-38.0 °C)
  // Replace with actual sensor code
  int analogValue = analogRead(TEMPERATURE_PIN);
  float temperature = map(analogValue, 0, 4095, 360, 380) / 10.0 + random(-2, 3) / 10.0;
  return temperature;
}

float readSpO2() {
  // Simulate SpO2 reading (95-100%)
  // Replace with actual sensor code
  int analogValue = analogRead(SPO2_PIN);
  float spo2 = map(analogValue, 0, 4095, 95, 100) + random(-1, 2);
  return spo2;
}
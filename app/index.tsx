import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import Slider from '@react-native-community/slider';
import { Picker } from '@react-native-picker/picker'; // npx expo install @react-native-picker/picker
import { TRAINS } from '../data/indianrailwaydata';

export default function AlarmSimulator() {
  const [selectedTrain, setSelectedTrain] = useState(TRAINS[0]);
  const [destStation, setDestStation] = useState(TRAINS[0].stations[1]);
  const [currentKM, setCurrentKM] = useState(0);
  const [radius, setRadius] = useState(20);

  // LOGIC FIX: Ensure we use precise numbers
  const remaining = Number(destStation.distance) - Number(currentKM);
  // The alarm should trigger when you are within the radius but HAVEN'T passed the station yet
  const isAlarmTriggered = remaining <= radius && remaining > 0;

  // Sound/Alert Logic
  useEffect(() => {
    if (isAlarmTriggered) {
      // In a real app, this is where Audio.play() would go
      console.log("ALARM ACTIVE");
    }
  }, [isAlarmTriggered]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      
      {/* 1. TRAIN SELECTION */}
      <View style={styles.card}>
        <Text style={styles.label}>Select train</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedTrain.trainNo}
            onValueChange={(itemValue) => {
              const train = TRAINS.find(t => t.trainNo === itemValue);
              if (train) {
                setSelectedTrain(train);
                setDestStation(train.stations[1]); // Reset destination to first stop
                setCurrentKM(0); // Reset distance
              }
            }}
            style={styles.picker}
            dropdownIconColor="#FFF"
          >
            {TRAINS.map(t => (
              <Picker.Item key={t.trainNo} label={`${t.trainNo} — ${t.trainName}`} value={t.trainNo} color="#FFF" />
            ))}
          </Picker>
        </View>
        <View style={styles.badgeRow}>
          <Text style={styles.badgeBlue}>{selectedTrain.trainNo}</Text>
          <Text style={styles.badgeText}>{selectedTrain.from} → {selectedTrain.to}</Text>
          <Text style={styles.badgeGreen}>{selectedTrain.totalDistance} km total</Text>
        </View>
      </View>

      {/* 2. STATION LIST */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Station list</Text>
        <View style={styles.tableHeader}>
          <Text style={[styles.col, { flex: 2 }]}>Station</Text>
          <Text style={styles.col}>Code</Text>
          <Text style={styles.col}>Dist</Text>
          <Text style={styles.col}>Arr.</Text>
        </View>
        {selectedTrain.stations.map((s, index) => (
          <View key={index} style={styles.tableRow}>
            <Text style={[styles.rowText, { flex: 2, fontWeight: 'bold' }]}>{s.stationName}</Text>
            <Text style={styles.rowText}>{s.stationCode}</Text>
            <Text style={styles.rowText}>{s.distance} km</Text>
            <Text style={styles.rowText}>{s.arrivalTime || '—'}</Text>
          </View>
        ))}
      </View>

      {/* 3. SIMULATOR CONTROLS */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Alarm simulator</Text>
        
        <Text style={styles.label}>Destination station</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={destStation.stationCode}
            onValueChange={(val) => setDestStation(selectedTrain.stations.find(s => s.stationCode === val))}
            style={styles.picker}
            dropdownIconColor="#FFF"
          >
            {selectedTrain.stations.map(s => (
              <Picker.Item key={s.stationCode} label={`${s.stationName} (${s.distance} km)`} value={s.stationCode} color="#FFF" />
            ))}
          </Picker>
        </View>

        <Text style={styles.label}>Alarm radius: {radius} km</Text>
        <Slider
          style={styles.slider}
          minimumValue={5}
          maximumValue={50}
          step={1}
          value={radius}
          onValueChange={(v) => setRadius(v)}
          minimumTrackTintColor="#007AFF"
          maximumTrackTintColor="#444"
        />

        <Text style={styles.label}>Current distance travelled: {Math.floor(currentKM)} km</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={selectedTrain.totalDistance}
          step={1}
          value={currentKM}
          onValueChange={(v) => setCurrentKM(v)}
          minimumTrackTintColor="#007AFF"
          maximumTrackTintColor="#444"
        />

        {/* METRICS */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{Math.floor(currentKM)}</Text>
            <Text style={styles.statSub}>Travelled (KM)</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statVal, {color: remaining < 0 ? '#FF3B30' : '#FFF'}]}>
                {remaining > 0 ? Math.floor(remaining) : 0}
            </Text>
            <Text style={styles.statSub}>KM left</Text>
          </View>
        </View>

        {/* THE STATUS BAR (Visual Trigger) */}
        <View style={[
          styles.statusBar, 
          { backgroundColor: isAlarmTriggered ? '#7f1d1d' : '#14532d' }
        ]}>
          <Text style={styles.statusText}>
            {isAlarmTriggered 
              ? `🚨 ALARM ACTIVE! Within ${radius}km of ${destStation.stationName}` 
              : remaining <= 0 
                ? "Destination Reached" 
                : `Safe — ${Math.floor(remaining)} km to go`}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

// ... styles stay the same as your previous message

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  content: { padding: 15, paddingTop: 50 },
  card: { backgroundColor: '#1E1E1E', borderRadius: 12, padding: 15, marginBottom: 20 },
  cardTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  label: { color: '#AAA', fontSize: 12, marginBottom: 5 },
  pickerContainer: { backgroundColor: '#2A2A2A', borderRadius: 8, marginBottom: 15 },
  picker: { color: '#FFF', height: 50 },
  badgeRow: { flexDirection: 'row', gap: 10, marginTop: 5 },
  badgeBlue: { backgroundColor: '#1E3A8A', color: '#93C5FD', paddingHorizontal: 8, borderRadius: 4, fontSize: 11 },
  badgeGreen: { backgroundColor: '#064E3B', color: '#6EE7B7', paddingHorizontal: 8, borderRadius: 4, fontSize: 11 },
  badgeText: { color: '#AAA', fontSize: 11 },
  tableHeader: { flexDirection: 'row', borderBottomWidth: 1, borderColor: '#333', paddingBottom: 10 },
  tableRow: { flexDirection: 'row', paddingVertical: 10, borderBottomWidth: 0.5, borderColor: '#222' },
  col: { color: '#666', fontSize: 12, flex: 1 },
  rowText: { color: '#DDD', fontSize: 12, flex: 1 },
  slider: { width: '100%', height: 40, marginBottom: 15 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 15 },
  statBox: { flex: 1, backgroundColor: '#262626', padding: 10, borderRadius: 8, alignItems: 'center' },
  statVal: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  statSub: { color: '#666', fontSize: 10 },
  statusBar: { padding: 15, borderRadius: 8, alignItems: 'center' },
  statusText: { color: '#FFF', fontWeight: 'bold', fontSize: 13 }
});
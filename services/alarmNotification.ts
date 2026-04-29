import { Audio } from 'expo-av';
import * as Notifications from 'expo-notifications';

let soundObject: Audio.Sound | null = null;

export const triggerAlarm = async () => {
  // 1. Show the visual notification
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "STATION ARRIVING! 🚉",
      body: "Wake up and collect your luggage.",
      sound: true,
      priority: Notifications.AndroidNotificationPriority.MAX,
    },
    trigger: null,
  });

  // 2. Play a loud, looping alarm sound
  try {
    if (soundObject) await soundObject.unloadAsync();
    
    const { sound } = await Audio.Sound.createAsync(
      require('../assets/sounds/alarm.mp3'), // Put an mp3 here!
      { shouldPlay: true, isLooping: true }
    );
    soundObject = sound;
  } catch (error) {
    console.log("Error playing alarm sound", error);
  }
};

export const stopAlarm = async () => {
  if (soundObject) {
    await soundObject.stopAsync();
    await soundObject.unloadAsync();
    soundObject = null;
  }
};
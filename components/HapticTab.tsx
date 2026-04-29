import * as Haptics from 'expo-haptics';
import { Platform, Pressable, type PressableProps } from 'react-native';

/**
 * This component adds a small vibration when a user taps a tab button.
 * It's a standard UX practice in 2026 to make apps feel more "premium."
 */
export function HapticTab(props: PressableProps) {
  return (
    <Pressable
      {...props}
      onPressIn={(ev) => {
        // We only trigger haptics on iOS or modern Android devices
        if (Platform.OS === 'ios') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        props.onPressIn?.(ev);
      }}
    />
  );
}
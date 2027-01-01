import Animated from 'react-native-reanimated';
import { Ellipse, Path } from 'react-native-svg';

export const FACE_WIDTH = 900;

export const FACE_HEIGHT = 760;

export const CANVAS = { x: -60, y: -230, width: 1020, height: 1130 };

export const LOOK_MS = 2600;

export const MAX_PUPIL_OFFSET = 29;

export const BLINK_MS = 170;

export const REST_PUPIL_Y = 8;

export const FACE_STROKE = 30;

export const ANIMATED_ELLIPSE = Animated.createAnimatedComponent(Ellipse);

export const ANIMATED_PATH = Animated.createAnimatedComponent(Path);

const mock = jest.requireActual('react-native-reanimated/src/mock');

const createMutable = (value) => {
  let current = value;
  return { get: () => current, set: (next) => (current = next) };
};

module.exports = {
  ...mock,
  makeMutable: createMutable,
  useSharedValue: (value) => jest.requireActual('react').useState(() => createMutable(value))[0],
  useReducedMotion: () => false,
  useFrameCallback: () => ({ setActive: () => undefined, isActive: false, callbackId: 0 }),
};

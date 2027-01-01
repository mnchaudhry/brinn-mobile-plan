export const getVoiceLevel = (decibels: number | undefined) => Math.max(0.35, Math.min(1, ((decibels ?? -50) + 50) / 40));

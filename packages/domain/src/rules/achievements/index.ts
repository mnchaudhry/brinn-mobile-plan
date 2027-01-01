import { type Achievement } from '../../entities/entities.types';
import { getEntryPhoto, getStreak, isWritten } from '../entries';
import { type AchievementFacts, type AchievementInput } from './achievements.types';

const countTo = (now: number, of: number) => ({ now: Math.min(now, of), of });

const measure = (achievement: Achievement, { today, entries, goals, people, tasks }: AchievementFacts) => {
  const streak = getStreak(entries, today);
  const progress: Readonly<Record<string, Achievement['progress']>> = {
    'first-words': countTo(entries.filter(isWritten).length, 1),
    'fresh-start': countTo(goals.length, 1),
    'picture-this': countTo(entries.filter(getEntryPhoto).length, 1),
    'full-page': countTo(entries.filter((entry) => getEntryPhoto(entry) && entry.body && entry.moods.length > 0).length, 1),
    'on-a-roll': countTo(streak, 7),
    'inner-circle': countTo(people.length, 10),
    'true-to-your-word': countTo(tasks.filter(({ status }) => status === 'done').length, 10),
    'second-nature': countTo(streak, 30),
    'old-friends': countTo(streak, 90),
  };
  return progress[achievement.key] ?? achievement.progress;
};

export const evaluateAchievements = ({ achievements, ...facts }: AchievementInput): Achievement[] =>
  achievements.map((achievement) => {
    const progress = measure(achievement, facts);
    const isReached = progress !== null && progress.now >= progress.of;
    return { ...achievement, progress, earnedAt: achievement.earnedAt ?? (isReached ? facts.today : null) };
  });

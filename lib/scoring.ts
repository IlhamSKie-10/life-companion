export function calculateDailyScore(logs: any[]) {
  return logs.reduce((sum, log) => {
    if (!log.completed) return sum;
    return sum + log.habit.weight;
  }, 0);
}

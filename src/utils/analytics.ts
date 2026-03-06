export interface WorkoutLogWithExercises {
  duration_minutes: number;
  tired_level: number;
  executed_at: Date;
  exercise_logs: {
    exercise: { muscle_group: string };
    sets_done: number;
    reps_done: number;
    load_kg: number;
  }[];
}

/**
 * Calcula o ACWR (Acute:Chronic Workload Ratio)
 * acute = média carga (duration × tired) últimos 7 dias
 * chronic = média carga últimos 28 dias
 * ratio = acute / chronic
 */
export function calcACWR(logs: WorkoutLogWithExercises[]) {
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const twentyEightDaysAgo = new Date(now.getTime() - 28 * 24 * 60 * 60 * 1000);

  const acuteLogs = logs.filter(log => new Date(log.executed_at) >= sevenDaysAgo);
  const chronicLogs = logs.filter(log => new Date(log.executed_at) >= twentyEightDaysAgo);

  const calcWorkload = (l: WorkoutLogWithExercises[]) => 
    l.length > 0 ? l.reduce((acc, curr) => acc + (curr.duration_minutes * curr.tired_level), 0) / l.length : 0;

  const acute = calcWorkload(acuteLogs);
  const chronic = calcWorkload(chronicLogs);
  const ratio = chronic > 0 ? acute / chronic : 0;

  let status = 'green';
  if (ratio > 1.3) status = 'red';
  else if (ratio < 0.8 && ratio > 0) status = 'yellow';

  return { acute, chronic, ratio, status };
}

/**
 * Calcula o volume semanal por grupo muscular
 * volume = sets_done × reps_done × load_kg
 */
export function weeklyVolumeByMuscle(logs: WorkoutLogWithExercises[]): Record<string, number> {
  const volume: Record<string, number> = {};

  logs.forEach(log => {
    log.exercise_logs.forEach(exLog => {
      const muscle = exLog.exercise.muscle_group;
      const totalVolume = exLog.sets_done * exLog.reps_done * exLog.load_kg;
      volume[muscle] = (volume[muscle] || 0) + totalVolume;
    });
  });

  return volume;
}

/**
 * Retorna a progressão de carga máxima por exercício
 */
export function loadProgressionByExercise(exerciseId: string, logs: any[]) {
  return logs
    .map(log => {
      const exLog = log.exercise_logs.find((el: any) => el.exercise_id === exerciseId);
      return exLog ? { date: log.executed_at, max_load: exLog.load_kg } : null;
    })
    .filter(item => item !== null)
    .sort((a, b) => new Date(a!.date).getTime() - new Date(b!.date).getTime());
}

export const activityLevels = [
  { id: 'low', label: 'Mostly sitting', factor: 1.2 },
  { id: 'light', label: '1–2 sessions', factor: 1.375 },
  { id: 'moderate', label: '3–4 sessions', factor: 1.55 },
  { id: 'high', label: '5+ sessions', factor: 1.725 },
]

export const goals = [
  { id: 'cut', label: 'Lean out', protein: 2, programId: 'engine-room' },
  { id: 'maintain', label: 'Stay sharp', protein: 1.6, programId: 'run-club' },
  { id: 'build', label: 'Build muscle', protein: 1.8, programId: 'iron-foundations' },
]

export const BMI_MIN = 15
export const BMI_MAX = 40

const bmiLabel = (bmi) => {
  if (bmi < 18.5) return 'Below healthy range'
  if (bmi < 25) return 'Healthy range'
  if (bmi < 30) return 'Above healthy range'
  return 'Well above healthy range'
}

/** Estimates for adults, using the Mifflin-St Jeor equation. */
export function bodyMetrics({ sex, age, height, weight, activity, goal }) {
  const bmi = weight / (height / 100) ** 2
  const resting = 10 * weight + 6.25 * height - 5 * age + (sex === 'male' ? 5 : -161)
  const maintenance = resting * activityLevels.find((level) => level.id === activity).factor

  // Never suggest a deficit to someone underweight, or one below a safe floor.
  const noDeficit = goal === 'cut' && bmi < 18.5
  let calories = maintenance
  if (goal === 'build') calories = maintenance + 300
  if (goal === 'cut' && !noDeficit) {
    const floor = sex === 'male' ? 1500 : 1200
    calories = Math.min(maintenance, Math.max(maintenance - 450, floor))
  }

  return {
    bmi,
    label: bmiLabel(bmi),
    calories: Math.round(calories / 10) * 10,
    protein: Math.round(weight * goals.find((item) => item.id === goal).protein),
    water: weight * 0.035,
    noDeficit,
  }
}

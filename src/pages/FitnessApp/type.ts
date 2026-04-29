export interface Workout {
  id: string;
  name: string;
  date: string;
  type: 'Cardio' | 'Strength' | 'Yoga' | 'HIIT' | 'Other';
  duration: number;
  calories: number;
  notes: string;
  status: 'Hoàn thành' | 'Bỏ lỡ';
}

export interface HealthMetric {
  id: string;
  date: string;
  weight: number;
  height: number;
  restingHeartRate: number;
  sleepHours: number;
}

export interface Goal {
  id: string;
  name: string;
  type: 'Giảm cân' | 'Tăng cơ' | 'Cải thiện sức bền' | 'Khác';
  targetValue: number;
  currentValue: number;
  deadline: string;
  status: 'Đang thực hiện' | 'Đã đạt' | 'Đã hủy';
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core' | 'Full Body';
  difficulty: 'Dễ' | 'Trung bình' | 'Khó';
  shortDesc: string;
  caloriesPerHour: number;
  instructions: string;
}
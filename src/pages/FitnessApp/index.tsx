import React, { useState, useEffect } from 'react';
import { Tabs, Typography, Layout } from 'antd';
import Dashboard from './components/Dashboard';
import WorkoutLog from './components/WorkoutLog';
import HealthMetrics from './components/HealthMetrics';
import GoalManagement from './components/GoalManagement';
import ExerciseLibrary from './components/ExerciseLibrary';
import { Workout, HealthMetric, Goal, Exercise } from './type';

const { Header, Content } = Layout;
const { Title } = Typography;

const getLS = (key: string) => JSON.parse(localStorage.getItem(key) || '[]');
const setLS = (key: string, data: any) => localStorage.setItem(key, JSON.stringify(data));

const FitnessApp: React.FC = () => {
  const [workouts, setWorkouts] = useState<Workout[]>(getLS('fit_workouts'));
  const [metrics, setMetrics] = useState<HealthMetric[]>(getLS('fit_metrics'));
  const [goals, setGoals] = useState<Goal[]>(getLS('fit_goals'));
  const [exercises, setExercises] = useState<Exercise[]>(getLS('fit_exercises'));

  useEffect(() => setLS('fit_workouts', workouts), [workouts]);
  useEffect(() => setLS('fit_metrics', metrics), [metrics]);
  useEffect(() => setLS('fit_goals', goals), [goals]);
  useEffect(() => setLS('fit_exercises', exercises), [exercises]);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', alignItems: 'center' }}>
        <Title level={3} style={{ margin: 0, color: '#1890ff' }}>Hệ thống Theo dõi Sức khỏe</Title>
      </Header>
      <Content style={{ padding: 24}}>
        <div style={{ background: '#fff', borderRadius: 8, minHeight: 'auto', paddingBottom: 24 }}>
          <Tabs defaultActiveKey="1" size="large" centered>
            <Tabs.TabPane tab="Dashboard" key="1"><Dashboard workouts={workouts} metrics={metrics} goals={goals} /></Tabs.TabPane>
            <Tabs.TabPane tab="Nhật ký tập luyện" key="2"><WorkoutLog workouts={workouts} setWorkouts={setWorkouts} /></Tabs.TabPane>
            <Tabs.TabPane tab="Chỉ số sức khỏe" key="3"><HealthMetrics metrics={metrics} setMetrics={setMetrics} /></Tabs.TabPane>
            <Tabs.TabPane tab="Quản lý mục tiêu" key="4"><GoalManagement goals={goals} setGoals={setGoals} /></Tabs.TabPane>
            <Tabs.TabPane tab="Thư viện bài tập" key="5"><ExerciseLibrary exercises={exercises} setExercises={setExercises} /></Tabs.TabPane>
          </Tabs>
        </div>
      </Content>
    </Layout>
  );
};

export default FitnessApp;
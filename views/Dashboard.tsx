import React from 'react';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar 
} from 'recharts';
import { Student, StudentStatus } from '../types';
import { UserAddIcon, StudentsIcon } from '../components/icons';

interface DashboardProps {
  students: Student[];
  setView: (view: string) => void;
}

// --- MOCK & CALCULATED DATA ---

// 1. Enrollment Trends Data (Mock)
const enrollmentTrendsData = [
  { year: '2022-2023', BSIT: 120, BSHM: 85, BSTM: 65 },
  { year: '2023-2024', BSIT: 145, BSHM: 95, BSTM: 70 },
  { year: '2024-2025', BSIT: 160, BSHM: 100, BSTM: 80 },
  { year: '2025-2026', BSIT: 155, BSHM: 110, BSTM: 85 }, // Current
];

// 2. Enrollment Prediction Data (Calculated + Mock Prediction)
const calculatePredictionData = (students: Student[]) => {
  const currentBSIT = students.filter(s => s.courseId === 'BSIT' && s.isActive).length;
  const currentBSHM = students.filter(s => s.courseId === 'BSHM' && s.isActive).length;
  const currentBSTM = students.filter(s => s.courseId === 'BSTM' && s.isActive).length;

  return [
    { program: 'BSIT', current: currentBSIT, predicted: Math.floor(currentBSIT * 1.1) },
    { program: 'BSHM', current: currentBSHM, predicted: Math.floor(currentBSHM * 1.08) },
    { program: 'BSTM', current: currentBSTM, predicted: Math.floor(currentBSTM * 1.12) },
  ];
};

// 3. Student Performance Data (Calculated)
const calculatePerformanceData = (students: Student[]) => {
  const subjectsToTrack: Record<string, string> = {
    'CITE1003': 'Prog. 1', // BSIT
    'COSC1003': 'Data Struct.', // BSIT
    'CITE1011': 'Info. Mgmt', // BSIT
    'HM101': 'Intro to Hosp.', // BSHM
    'TM101': 'Intro to Tour.', // BSTM
  };

  const performance = Object.keys(subjectsToTrack).map(code => {
    const grades = students
      .map(s => s.grades[code])
      .filter((g): g is number => typeof g === 'number');
    
    const avg = grades.length > 0 ? grades.reduce((a, b) => a + b, 0) / grades.length : 0;
    
    // Invert for radar chart (lower grade is better, so we want a higher bar)
    // 5 is failing, 1 is best. So we can do (5 - avg) to show "performance score"
    const performanceScore = avg > 0 ? 5 - avg : 0;

    return { subject: subjectsToTrack[code], averageGrade: parseFloat(performanceScore.toFixed(2)), fullMark: 4 };
  });

  return performance;
};

// 4. Retention Data (Calculated)
const calculateRetentionData = (students: Student[]) => {
  const nonGraduated = students.filter(s => s.status !== StudentStatus.Graduated);
  const retained = nonGraduated.filter(s => s.isActive).length;
  const dropped = nonGraduated.length - retained;

  return [
    { name: 'Retained', value: retained },
    { name: 'Dropped Out', value: dropped },
  ];
};


// --- UI COMPONENTS ---

const QuickActionCard: React.FC<{ title: string; onClick: () => void; icon: React.ReactNode; color: string }> = ({ title, onClick, icon, color }) => (
    <button onClick={onClick} className={`p-6 rounded-xl shadow-lg text-white ${color} flex items-center gap-4 transition-transform transform hover:scale-105`}>
        {icon}
        <span className="text-xl font-bold">{title}</span>
    </button>
);

const ChartCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-bold text-blue-900 mb-4">{title}</h3>
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>{children}</ResponsiveContainer>
        </div>
    </div>
);


// --- MAIN DASHBOARD COMPONENT ---

const Dashboard: React.FC<DashboardProps> = ({ students, setView }) => {

  const predictionData = calculatePredictionData(students);
  const performanceData = calculatePerformanceData(students);
  const retentionData = calculateRetentionData(students);
  const retentionColors = ['#34D399', '#F87171']; // Green for retained, Red for dropped

  return (
    <div className="p-6 space-y-6">
      {/* Row 1: Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <QuickActionCard 
          title="Admit New Student" 
          onClick={() => setView('admissions')} 
          icon={<UserAddIcon className="w-10 h-10" />}
          color="bg-blue-800"
        />
        <QuickActionCard 
          title="Manage Students" 
          onClick={() => setView('students')} 
          icon={<StudentsIcon className="w-10 h-10" />}
          color="bg-yellow-500"
        />
      </div>

      {/* Row 2: Enrollment Trends & Prediction */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Enrollment Trends">
          <LineChart data={enrollmentTrendsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }}/>
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="BSIT" stroke="#003366" strokeWidth={2} />
            <Line type="monotone" dataKey="BSHM" stroke="#FFC300" strokeWidth={2} />
            <Line type="monotone" dataKey="BSTM" stroke="#34D399" strokeWidth={2} />
          </LineChart>
        </ChartCard>
        
        <ChartCard title="Enrollment Prediction">
          <BarChart data={predictionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="program" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="current" fill="#8884d8" name="Current Enrollment" />
            <Bar dataKey="predicted" fill="#82ca9d" name="Predicted Enrollment" />
          </BarChart>
        </ChartCard>
      </div>

      {/* Row 3: Performance & Retention */}
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Student Performance (Avg by Subject)">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={performanceData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }}/>
            <PolarRadiusAxis angle={30} domain={[0, 4]} tick={false} />
            <Radar name="Performance Score" dataKey="averageGrade" stroke="#003366" fill="#003366" fillOpacity={0.6} />
            <Tooltip formatter={(value) => `${(5 - (value as number)).toFixed(2)} (GWA)`} />
             <Legend />
          </RadarChart>
        </ChartCard>

        <ChartCard title="Student Retention">
          <PieChart>
            <Pie
              data={retentionData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {retentionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={retentionColors[index % retentionColors.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ChartCard>
      </div>
    </div>
  );
};

export default Dashboard;

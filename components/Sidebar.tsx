import React, { useState } from 'react';
import { DashboardIcon, GraduationIcon, LogoutIcon, ProspectusIcon, StudentsIcon, ChevronDownIcon, ChevronUpIcon, AlertIcon, UserAddIcon, GradesIcon, SchedulingIcon, ClassScheduleIcon, SchoolIcon, ArchiveBoxIcon, PrintIcon, ReportsIcon, CogIcon } from './icons';

interface SidebarProps {
  currentView: string;
  setView: (view: string) => void;
  onLogout: () => void;
  setSelectedCourse: (courseId: string | null) => void;
  selectedCourse: string | null;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
  children?: React.ReactNode;
  level?: number;
}> = ({ icon, label, isActive, onClick, children, level = 1 }) => {
  const paddingLeft = {
    1: 'pl-3',
    2: 'pl-8',
    3: 'pl-12',
  }[level] || 'pl-3';

  return (
    <a
      href="#"
      onClick={(e) => { e.preventDefault(); onClick(); }}
      className={`flex items-center p-3 rounded-lg transition-all duration-200 border-l-4 ${
        isActive
          ? 'border-yellow-400 bg-blue-800 text-white font-bold'
          : 'border-transparent text-blue-200 hover:bg-blue-700 hover:border-blue-500'
      } ${paddingLeft}`}
    >
      {icon}
      <span className="ml-3 font-semibold">{label}</span>
      {children}
    </a>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, onLogout, setSelectedCourse }) => {
  const [isStudentMenuOpen, setStudentMenuOpen] = useState(false);
  const [isSchedulingMenuOpen, setSchedulingMenuOpen] = useState(false);
  
  const baccalaureateViews = ['students']; // 'students' now represents the unified baccalaureate page
  const studentCategoryViews = [...baccalaureateViews, 'seniorHigh', 'studentDetail', 'currentSemesterView', 'irregular', 'rafViewer', 'rafViewerSHS'];
  const schedulingViews = ['scheduling', 'classSchedule', 'archivedItems', 'facultyLoad', 'facultyDetail'];

  const handleStudentMenuToggle = () => {
    setStudentMenuOpen(!isStudentMenuOpen);
  }
  
  const handleSchedulingMenuToggle = () => {
    setSchedulingMenuOpen(!isSchedulingMenuOpen);
  }

  const handleViewChange = (view: string) => {
    setView(view);
    setSelectedCourse(null);
  }

  return (
    <div className="w-80 bg-blue-900 text-white flex flex-col h-screen fixed print:hidden">
      <div className="p-4 h-20 border-b border-blue-800 flex items-center justify-center">
        <h1 className="text-yellow-400 text-xl font-bold">STI College Davao</h1>
      </div>
      <nav className="flex-grow p-4 overflow-y-auto custom-scrollbar">
        <ul className="space-y-2">
          <li>
             <NavItem
                icon={<DashboardIcon className="w-6 h-6" />}
                label="Dashboard"
                isActive={currentView === 'dashboard'}
                onClick={() => handleViewChange('dashboard')}
              />
          </li>
           <li>
            <NavItem
              icon={<UserAddIcon className="w-6 h-6" />}
              label="Admissions"
              isActive={currentView === 'admissions'}
              onClick={() => handleViewChange('admissions')}
            />
          </li>
          <li>
            <NavItem
              icon={<StudentsIcon className="w-6 h-6" />}
              label="Student Categories"
              isActive={isStudentMenuOpen || studentCategoryViews.includes(currentView)}
              onClick={handleStudentMenuToggle}
            >
               <span className="ml-auto">
                 {isStudentMenuOpen ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
               </span>
            </NavItem>
            {isStudentMenuOpen && (
                <ul className="space-y-1 mt-1">
                    <li>
                        <NavItem
                            icon={<SchoolIcon className="w-6 h-6" />}
                            label="Baccalaureate"
                            level={2}
                            isActive={baccalaureateViews.includes(currentView)}
                            onClick={() => handleViewChange('students')}
                        />
                    </li>
                    <li>
                        <NavItem
                            icon={<ProspectusIcon className="w-6 h-6" />}
                            label="Senior High School"
                            level={2}
                            isActive={currentView === 'seniorHigh'}
                            onClick={() => handleViewChange('seniorHigh')}
                        />
                    </li>
                    <li>
                      <NavItem
                        icon={<AlertIcon className="w-6 h-6" />}
                        label="Irregular"
                        level={2}
                        isActive={currentView === 'irregular'}
                        onClick={() => handleViewChange('irregular')}
                      />
                    </li>
                    <li>
                        <NavItem
                            icon={<PrintIcon className="w-6 h-6" />}
                            label="Registration Assessment Form - Tertiary"
                            level={2}
                            isActive={currentView === 'rafViewer'}
                            onClick={() => handleViewChange('rafViewer')}
                        />
                    </li>
                    <li>
                        <NavItem
                            icon={<PrintIcon className="w-6 h-6" />}
                            label="Registration Assessment Form - SHS"
                            level={2}
                            isActive={currentView === 'rafViewerSHS'}
                            onClick={() => handleViewChange('rafViewerSHS')}
                        />
                    </li>
                </ul>
            )}
          </li>
          <li>
            <NavItem
              icon={<GradesIcon className="w-6 h-6" />}
              label="Student Grades"
              isActive={currentView === 'studentGrades'}
              onClick={() => handleViewChange('studentGrades')}
            />
          </li>
           <li>
            <NavItem
              icon={<ReportsIcon className="w-6 h-6" />}
              label="Academic Reports"
              isActive={currentView === 'reports'}
              onClick={() => handleViewChange('reports')}
            />
          </li>
           <li>
            <NavItem
              icon={<SchedulingIcon className="w-6 h-6" />}
              label="Scheduling"
              isActive={isSchedulingMenuOpen || schedulingViews.includes(currentView)}
              onClick={handleSchedulingMenuToggle}
            >
               <span className="ml-auto">
                 {isSchedulingMenuOpen ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
               </span>
            </NavItem>
            {isSchedulingMenuOpen && (
                <ul className="space-y-1 mt-1">
                    <li>
                        <NavItem
                            icon={<SchedulingIcon className="w-6 h-6" />}
                            label="Scheduling Management"
                            level={2}
                            isActive={currentView === 'scheduling'}
                            onClick={() => handleViewChange('scheduling')}
                        />
                    </li>
                    <li>
                        <NavItem
                            icon={<ClassScheduleIcon className="w-6 h-6" />}
                            label="Class Scheduling"
                            level={2}
                            isActive={currentView === 'classSchedule'}
                            onClick={() => handleViewChange('classSchedule')}
                        />
                    </li>
                    <li>
                        <NavItem
                            icon={<StudentsIcon className="w-6 h-6" />}
                            label="Faculty Load"
                            level={2}
                            isActive={currentView === 'facultyLoad' || currentView === 'facultyDetail'}
                            onClick={() => handleViewChange('facultyLoad')}
                        />
                    </li>
                    <li>
                      <NavItem
                        icon={<ArchiveBoxIcon className="w-6 h-6" />}
                        label="Archived Items"
                        level={2}
                        isActive={currentView === 'archivedItems'}
                        onClick={() => handleViewChange('archivedItems')}
                      />
                    </li>
                </ul>
            )}
          </li>
           <li>
            <NavItem
              icon={<CogIcon className="w-6 h-6" />}
              label="User Management"
              isActive={currentView === 'userManagement'}
              onClick={() => handleViewChange('userManagement')}
            />
          </li>
          <li>
            <NavItem
              icon={<ProspectusIcon className="w-6 h-6" />}
              label="Prospectus"
              isActive={currentView === 'prospectus'}
              onClick={() => handleViewChange('prospectus')}
            />
          </li>
        </ul>
      </nav>
       <div className="p-4 border-t border-blue-800">
          <NavItem
            icon={<LogoutIcon className="w-6 h-6" />}
            label="Logout"
            isActive={false}
            onClick={onLogout}
          />
         <p className="text-sm text-blue-300 text-center mt-4">&copy; {new Date().getFullYear()} STI College Davao</p>
      </div>
    </div>
  );
};

export default Sidebar;
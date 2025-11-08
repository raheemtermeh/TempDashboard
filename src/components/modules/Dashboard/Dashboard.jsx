import React, { Suspense } from 'react';
import { Shield, Bug, Clock, Server, Activity, AlertTriangle, Cpu } from 'lucide-react';
import NeonButton from '../../core/NeonButton';
import NeumorphicCard from '../../core/NeumorphicCard';
import MetricCard from './MetricCard'; // کامپوننت کارت آماری
import HeatmapPlaceholder from './VulnerabilityHeatmap'; // نقشه حرارتی
import ThreeDDataFlow from '../../core/ThreeDDataFlow'; // ویژوالایزر 3D دیتا محور
import LeakList from '../LeakDashboard/LeakList';
import ActivityFeed from '../../ActivityFeed';

// ------------------------------------------------
// Mock Data (داده‌های ساختگی)
// ------------------------------------------------
const mockMetrics = {
    totalScans: 12,
    totalVulnerabilities: 345,
    criticalLeaks: 1242, 
    avgFixTime: 4.2, 
    activeAssets: 85,
    lastActivity: '3 min ago'
};

const mockLeaks = [
  // رنگ‌های Hex برای استفاده در ویژوالایزر 3D و LeakList
  { id: 1, type: 'DB Credential', severity: 'Critical', count: 42, color: '#ff0000' }, 
  { id: 2, type: 'Email Pairs', severity: 'High', count: 1200, color: '#ffa500' }, 
  { id: 3, type: 'API Keys', severity: 'Medium', count: 3, color: '#ffff00' }, 
];

const mockActivity = [
    { time: '23:05', event: 'New vulnerability detected: XSS on /login', type: 'red' },
    { time: '22:45', event: 'Asset scan finished: WebServer-03', type: 'cyan' },
    { time: '22:15', event: 'User logged in: AdminUser', type: 'yellow' },
    { time: '22:01', event: 'Mitigation plan completed: Server-01', type: 'green' },
    { time: '21:30', event: 'Scan queue started: Nightly Check', type: 'cyan' },
];

const MAX_LEAK_THRESHOLD = 1500; 

// ------------------------------------------------
// کامپوننت اصلی Dashboard
// ------------------------------------------------

const Dashboard = () => {
  const totalInitialLeaks = mockLeaks.reduce((sum, leak) => sum + leak.count, 0);
  const criticalLevel = totalInitialLeaks / MAX_LEAK_THRESHOLD; 

  return (
    <div className="min-h-full bg-gray-900 relative p-4 lg:p-0">
      
      {/* 1. عنوان اصلی و آمارهای کلیدی */}
      <h2 className="text-4xl font-extrabold text-white mb-6 tracking-wider flex items-center">
        <Shield className="w-8 h-8 mr-3 text-green-400 neon-text" />
        SECURITY OPERATIONS CENTER
      </h2>

      {/* ردیف کارت‌های آماری (Metrics) - 4 ستون */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <MetricCard title="Active Assets" value={mockMetrics.activeAssets} icon={Server} color="cyan" />
        <MetricCard title="Total Bugs Found" value={mockMetrics.totalVulnerabilities} icon={Bug} color="yellow" />
        <MetricCard title="Total Leaks" value={totalInitialLeaks} icon={AlertTriangle} color="red" description="Critical and High Severity" />
        <MetricCard title="Avg Fix Time (Days)" value={mockMetrics.avgFixTime} icon={Clock} color="green" />
      </div>
 <HeatmapPlaceholder />
      {/* 2. بخش‌های میانی: Heatmap، فید فعالیت و توصیه‌ها (Grid 2/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* ستون چپ (2/3): Heatmap و فید فعالیت */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* Heatmap Placeholder */}

            <ActivityFeed mockActivity={mockActivity} />

        </div>

        {/* ستون راست (1/3): لیست لیک‌ها و توصیه‌های فوری */}
        <div className="lg:col-span-1 space-y-6">
            
            {/* لیست لیک‌های کنونی (LeakList) */}
            <LeakList mockLeaks={mockLeaks} />

            {/* کارت توصیه‌های فوری (Remediation) - محتوای بسیار کاربردی */}
            <NeumorphicCard className="p-6 border-l-4 border-red-500 space-y-4">
                <h3 className="text-xl font-bold text-red-400 flex items-center neon-text">
                    <AlertTriangle className="w-6 h-6 mr-2 animate-pulse" />
                    IMMEDIATE MITIGATION ACTIONS
                </h3>
                <p className='text-sm text-gray-400'>Based on real-time threats, the system recommends the following high-priority steps:</p>
                <NeonButton color="red" className="w-full mt-4" onClick={() => alert("Initiating Protocol...")}>
                    INITIATE CREDENTIAL ROTATION PROTOCOL
                </NeonButton>
            </NeumorphicCard>
        </div>
        
      </div>

      {/* 3. ویژوالایزر جریان داده سه‌بعدی (تمام عرض در پایین) - نمایش دیتا و مکان بحران */}
      <div className="mb-10 w-full">
         <h3 className="text-2xl font-bold text-cyan-400 mb-4 flex items-center">
            <Cpu className="w-6 h-6 mr-2" />
            LIVE 3D DATA FLOW: CRITICAL NODES
        </h3>
        <Suspense fallback={<NeumorphicCard className="h-96 flex items-center justify-center text-cyan-400">Loading 3D Data Flow...</NeumorphicCard>}>
            {/* ارسال mockLeaks برای نمایش داینامیک دیتا در فضای 3D */}
            <ThreeDDataFlow mockLeaks={mockLeaks} /> 
        </Suspense>
      </div>

      {/* 4. دکمه کنترلی نئونی (پایین صفحه) */}
      <div className="mt-4 text-center relative z-10">
        <NeonButton 
          color="cyan" 
          className="shadow-2xl px-10" 
          onClick={() => alert("Launching Deep Diagnostics...")}
        >
          LAUNCH DEEP DIAGNOSTICS
        </NeonButton>
      </div>
    </div>
  );
};

export default Dashboard;
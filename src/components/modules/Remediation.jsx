import React from 'react';
import NeumorphicCard from '../core/NeumorphicCard';
import NeonButton from '../core/NeonButton';
import { Target, CheckSquare, Clock, XCircle, List, ArrowRight } from 'lucide-react';

const mockTasks = [
    { id: 1, name: 'Rotate DB credentials exposed on Pastebin', severity: 'Critical', asset: 'SVR-001', status: 'Pending', daysOpen: 4 },
    { id: 2, name: 'Patch XSS vulnerability on login form', severity: 'High', asset: 'WEB-003', status: 'In Progress', daysOpen: 1 },
    { id: 3, name: 'Review API Key access on Github', severity: 'Medium', asset: 'API-GW', status: 'Completed', daysOpen: 7 },
    { id: 4, name: 'Update SSL certificate on staging server', severity: 'Low', asset: 'SVR-DB', status: 'Pending', daysOpen: 10 },
];

const Remediation = () => {
    const pendingTasks = mockTasks.filter(t => t.status === 'Pending').length;

    const getStatusClasses = (status) => {
        if (status === 'Pending') return 'text-yellow-400 border-yellow-700 bg-yellow-900/20';
        if (status === 'In Progress') return 'text-cyan-400 border-cyan-700 bg-cyan-900/20';
        if (status === 'Completed') return 'text-green-400 border-green-700 bg-green-900/20';
        return 'text-gray-400 border-gray-700 bg-gray-900/20';
    };

    return (
        <div className="p-8">
            <h2 className="text-4xl font-extrabold text-green-400 mb-10 neon-text flex items-center">
                <CheckSquare className="w-8 h-8 mr-3" />
                REMEDIATION & TASK MANAGER
            </h2>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <NeumorphicCard className="p-6 text-center border-b-4 border-yellow-500">
                    <p className="text-3xl font-bold text-yellow-400">{pendingTasks}</p>
                    <p className="text-gray-400 mt-1">PENDING TASKS</p>
                </NeumorphicCard>
                <NeumorphicCard className="p-6 text-center border-b-4 border-cyan-500">
                    <p className="text-3xl font-bold text-cyan-400">{mockTasks.filter(t => t.status === 'In Progress').length}</p>
                    <p className="text-gray-400 mt-1">IN PROGRESS</p>
                </NeumorphicCard>
                <NeumorphicCard className="p-6 text-center border-b-4 border-red-500">
                    <p className="text-3xl font-bold text-red-400">{mockTasks.filter(t => t.severity === 'Critical' && t.status !== 'Completed').length}</p>
                    <p className="text-gray-400 mt-1">CRITICAL OPEN</p>
                </NeumorphicCard>
            </div>

            {/* Task List */}
            <NeumorphicCard className="p-6">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <List className="w-6 h-6 mr-2 text-cyan-400" />
                    ALL OPEN TASKS
                </h3>

                <div className="space-y-4">
                    {mockTasks.map((task) => (
                        <div key={task.id} className={`p-4 rounded-xl dark-neumorphic-in transition duration-300 hover:shadow-cyan-500/10 border-l-4 ${task.severity === 'Critical' ? 'border-red-500' : 'border-cyan-500'}`}>
                            <div className="flex justify-between items-center">
                                {/* Title and Asset */}
                                <div>
                                    <p className="text-lg font-bold text-gray-50">{task.name}</p>
                                    <p className="text-xs text-gray-500 flex items-center mt-1">
                                        <Target className="w-3 h-3 mr-1" /> ASSET: <span className="text-cyan-400 ml-1">{task.asset}</span>
                                    </p>
                                </div>
                                
                                {/* Status and Actions */}
                                <div className="text-right">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusClasses(task.status)}`}>
                                        {task.status.toUpperCase()}
                                    </span>
                                    <p className="text-xs text-gray-500 mt-1 flex items-center justify-end">
                                        <Clock className="w-3 h-3 mr-1" /> OPEN: {task.daysOpen} DAYS
                                    </p>
                                </div>
                            </div>

                            <div className="mt-3 flex justify-end">
                                <NeonButton color="cyan" className="text-sm px-4 py-1.5" onClick={() => alert(`Viewing task ${task.id}`)}>
                                    <ArrowRight className="w-4 h-4 mr-1" /> View Details
                                </NeonButton>
                            </div>
                        </div>
                    ))}
                </div>
            </NeumorphicCard>
        </div>
    );
};

export default Remediation;
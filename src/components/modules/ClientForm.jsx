import React, { useState } from 'react';
import NeumorphicCard from '../core/NeumorphicCard';
import NeonButton from '../core/NeonButton';
import { Server, CheckCircle, XCircle, Plus, Zap, Trash2 } from 'lucide-react';
// فرض بر ایمپورت سیستم نوتیفیکیشن
// import { useNotification } from '../../context/NotificationContext'; 

// Mock useNotification برای اجرای لوکال بدون Context
const useNotification = () => ({
    addNotification: (message, type, color) => console.log(`Notification (${type}): ${message}`)
});

const isDomainValid = (domain) => {
    // Regex ساده برای اعتبارسنجی Domain/IP
    return /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$|^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\-]*[A-Za-z0-9])$/i.test(domain.replace('http://', '').replace('https://', ''));
};

const ClientForm = () => {
    const { addNotification } = useNotification();
    const [orgName, setOrgName] = useState('');
    const [newTarget, setNewTarget] = useState('');
    const [targets, setTargets] = useState(['https://www.corp-domain.com']);
    const [scanType, setScanType] = useState('Deep'); 
    
    const isTargetValid = isDomainValid(newTarget);
    const targetInputColor = newTarget === '' ? 'cyan' : (isTargetValid ? 'green' : 'red');

    const handleAddTarget = () => {
        if (isTargetValid && newTarget !== '' && !targets.includes(newTarget)) {
            setTargets([...targets, newTarget]);
            setNewTarget('');
            addNotification('Target added successfully.', 'success', 'green');
        } else if (!isTargetValid && newTarget !== '') {
            addNotification('Invalid domain or IP format.', 'error', 'red');
        }
    };
    
    const handleRemoveTarget = (targetToRemove) => {
        setTargets(targets.filter(t => t !== targetToRemove));
        addNotification(`Target ${targetToRemove} removed.`, 'info', 'cyan');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (targets.length === 0 || orgName.trim() === '') {
            addNotification("Organization name and at least one target are required.", 'error', 'red');
            return;
        }
        
        // Mock Submission with Notification
        addNotification(`${scanType} Scan initiated for ${orgName}.`, 'info', 'cyan', 8000); 
        // Reset form for clean UX
        setOrgName('');
        setTargets([]);
        setNewTarget('');
    };

    return (
        <div className="p-8">
            <h2 className="text-4xl font-extrabold text-cyan-400 mb-10 neon-text flex items-center">
                <Server className="w-8 h-8 mr-3" />
                NEW SCAN REGISTRATION
            </h2>
            
            <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto">
                <NeumorphicCard className="space-y-8">
                    <p className="text-gray-400 mb-6 font-light">
                        Input your organization's core details and define the scope of the vulnerability scan.
                    </p>

                    {/* 1. Organization Name */}
                    <div className="relative">
                        <label className="block text-sm font-medium text-gray-300 mb-1">ORGANIZATION NAME</label>
                        <input
                            type="text"
                            value={orgName}
                            onChange={(e) => setOrgName(e.target.value)}
                            // کلاس‌های input بهبود یافته
                            className="w-full p-3 rounded-xl dark-neumorphic-in bg-gray-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-gray-100 neon-input-focus transition-all duration-300 placeholder-gray-500"
                            placeholder="e.g., SecureCorp Inc."
                            required
                        />
                    </div>

                    {/* 2. Target List Input (Dynamic & Validated) */}
                    <div className="relative">
                        <label className="block text-sm font-medium text-gray-300 mb-1">TARGET IPS / DOMAINS</label>
                        <div className="flex space-x-3">
                            {/* Input Field با رنگ داینامیک */}
                            <input
                                type="text"
                                value={newTarget}
                                onChange={(e) => setNewTarget(e.target.value)}
                                onKeyPress={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddTarget(); } }}
                                className={`flex-grow p-3 rounded-xl dark-neumorphic-in bg-gray-800 focus:outline-none focus:ring-2 focus:ring-${targetInputColor}-500 text-gray-100 neon-input-focus transition-all duration-300 placeholder-gray-500`}
                                placeholder="Enter IP or Domain..."
                            />
                            {/* دکمه Add نئومورفیک */}
                            <NeonButton
                                type="button"
                                color={isTargetValid && newTarget ? 'green' : 'cyan'} // رنگ سبز برای فیلد پر و معتبر
                                onClick={handleAddTarget}
                                disabled={!isTargetValid || newTarget === '' || targets.includes(newTarget)}
                                className={`p-3 w-16 shadow-lg ${!isTargetValid || newTarget === '' ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                <Plus className="w-5 h-5 mx-auto" />
                            </NeonButton>
                        </div>
                        
                        {/* Tag List بهبود یافته و نئونی */}
                        <div className="mt-4 flex flex-wrap gap-3">
                            {targets.map((target, index) => (
                                <span 
                                    key={index}
                                    className="flex items-center text-sm px-3 py-1 rounded-full dark-neumorphic-out bg-gray-700 text-cyan-400 border border-cyan-700 hover:shadow-cyan-500/30 transition-shadow duration-200 cursor-default"
                                >
                                    {target}
                                    <button 
                                        type="button"
                                        onClick={() => handleRemoveTarget(target)}
                                        className="ml-2 text-red-400 hover:text-red-300 p-0.5 rounded-full hover:bg-red-900/50 transition-colors"
                                    >
                                        <Trash2 className="w-3 h-3" />
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* 3. Scan Type Toggle (Neumorphic Advanced) */}
                    <div className="relative">
                        <label className="block text-sm font-medium text-gray-300 mb-2">SCAN INTENSITY</label>
                        <div className="flex bg-gray-900 rounded-xl dark-neumorphic-in p-1">
                            {['Quick', 'Deep'].map((type) => (
                                <button
                                    key={type}
                                    type="button"
                                    onClick={() => setScanType(type)}
                                    // استایل نئومورفیک قوی‌تر برای انتخاب شده
                                    className={`flex-1 py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center tracking-wider ${
                                        scanType === type
                                            ? 'bg-cyan-600 text-gray-900 shadow-lg shadow-cyan-500/50 dark-neumorphic-out'
                                            : 'text-gray-400 dark-neumorphic-in hover:bg-gray-700/50'
                                    }`}
                                >
                                    {type === 'Deep' ? <CheckCircle className="w-5 h-5 mr-2" /> : <Zap className="w-5 h-5 mr-2" />}
                                    {type.toUpperCase()} SCAN
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    {/* 4. Submission Button */}
                    <NeonButton 
                        type="submit"
                        color="cyan"
                        className="w-full mt-8 py-4 text-lg"
                        disabled={targets.length === 0 || orgName.trim() === ''}
                    >
                        START SCANNING PROCESS
                    </NeonButton>
                </NeumorphicCard>
            </form>
        </div>
    );
};

export default ClientForm;
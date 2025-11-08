import React, { useState } from 'react';
import NeumorphicCard from '../core/NeumorphicCard';
import NeonButton from '../core/NeonButton';
import { Settings as SettingsIcon, Key, Zap, Save, User, Database, Globe, XCircleIcon } from 'lucide-react';

const Settings = () => {
  // Mock States
  const [profileName, setProfileName] = useState('Client-001 / SecureCorp');
  const [apiKey, setApiKey] = useState('**********TEST-API-KEY-001**********');
  const [dbStatus, setDbStatus] = useState(true); // Mock DB Connection Status

  const handleSave = () => {
    alert("Settings Saved Successfully! (Mock Action)");
  };

  return (
    <div className="p-8">
      <h2 className="text-4xl font-extrabold text-yellow-400 mb-10 neon-text flex items-center">
        <SettingsIcon className="w-8 h-8 mr-3" />
        SYSTEM SETTINGS & CONFIGURATION
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* ستون ۱: تنظیمات پروفایل و API */}
        <div className="lg:col-span-1 space-y-6">
            <NeumorphicCard className="p-6 space-y-5">
                <h3 className="text-xl font-bold text-gray-100 flex items-center mb-4">
                    <User className="w-5 h-5 mr-2 text-cyan-400" />
                    Profile Management
                </h3>
                
                <div className="relative">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Organization Name</label>
                    <input
                        type="text"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full p-3 rounded-xl dark-neumorphic-in bg-gray-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-gray-100 neon-input-focus transition-all duration-300"
                    />
                </div>
            </NeumorphicCard>

            <NeumorphicCard className="p-6 space-y-5">
                <h3 className="text-xl font-bold text-gray-100 flex items-center mb-4">
                    <Key className="w-5 h-5 mr-2 text-yellow-400" />
                    API Access Key
                </h3>
                
                <div className="relative">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Key Status: <span className="text-green-400 font-bold">Active</span></label>
                    <input
                        type="password"
                        value={apiKey}
                        readOnly // نمایش فقط خواندنی در MVP
                        className="w-full p-3 rounded-xl dark-neumorphic-in bg-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-100 neon-input-focus transition-all duration-300"
                    />
                </div>
                
                <NeonButton color="yellow" className="w-full mt-4" onClick={() => alert("New API Key Generated!")}>
                    GENERATE NEW KEY
                </NeonButton>
            </NeumorphicCard>
        </div>

        {/* ستون ۲: وضعیت اتصال سرویس‌ها (Mock) */}
        <NeumorphicCard className="lg:col-span-2 p-6 space-y-6">
            <h3 className="text-xl font-bold text-gray-100 flex items-center mb-4">
                <Globe className="w-5 h-5 mr-2 text-cyan-400" />
                Service Health & Connections
            </h3>
            
            <div className="space-y-4">
                {/* Mock Connection 1: Database Connector */}
                <div className="flex items-center justify-between p-4 rounded-xl dark-neumorphic-in bg-gray-700/50">
                    <div className="flex items-center">
                        <Database className="w-6 h-6 mr-3 text-cyan-400" />
                        <span className="text-lg text-gray-100">Internal DB Connector</span>
                    </div>
                    {dbStatus ? (
                        <span className="text-sm font-bold text-green-400 flex items-center">
                            <Zap className="w-4 h-4 mr-2" /> CONNECTED
                        </span>
                    ) : (
                        <span className="text-sm font-bold text-red-400 flex items-center">
                            <XCircleIcon className="w-4 h-4 mr-2" /> DISCONNECTED
                        </span>
                    )}
                </div>

                {/* Mock Connection 2: External Scan Engine */}
                 <div className="flex items-center justify-between p-4 rounded-xl dark-neumorphic-in bg-gray-700/50">
                    <div className="flex items-center">
                        <Zap className="w-6 h-6 mr-3 text-red-400" />
                        <span className="text-lg text-gray-100">External Leak Monitor</span>
                    </div>
                    <span className="text-sm font-bold text-green-400 flex items-center">
                        <Zap className="w-4 h-4 mr-2" /> CONNECTED
                    </span>
                </div>
                
                <div className="pt-4">
                     <NeonButton color="cyan" className="w-full" onClick={() => setDbStatus(!dbStatus)}>
                        TEST ALL CONNECTIONS (تست اتصالات)
                    </NeonButton>
                </div>
            </div>
        </NeumorphicCard>

      </div>

      {/* دکمه ذخیره اصلی */}
      <div className="mt-10 text-center">
        <NeonButton color="green" className="px-10" onClick={handleSave}>
          <Save className="w-6 h-6 mr-2" /> SAVE ALL SETTINGS
        </NeonButton>
      </div>
    </div>
  );
};

export default Settings;
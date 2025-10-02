import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, SettingsIcon, BellIcon, VolumeIcon, ImageIcon, MapPinIcon, KeyIcon, MoonIcon, SmartphoneIcon, RefreshCwIcon, LogOutIcon, CheckIcon, InfoIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
interface ApiKeys {
  googleVision: string;
  huggingFace: string;
}
const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    logout
  } = useAuth();
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [sounds, setSounds] = useState(true);
  const [locationTracking, setLocationTracking] = useState(true);
  const [highQualityImages, setHighQualityImages] = useState(false);
  const [apiKeys, setApiKeys] = useState<ApiKeys>({
    googleVision: '',
    huggingFace: ''
  });
  const [showApiInfo, setShowApiInfo] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'general' | 'api' | 'data' | 'about'>('general');
  // Simulate saving settings
  const handleSaveSettings = () => {
    // In a real app, this would save to a backend or local storage
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };
  // Handle logout
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  return <div className="min-h-screen bg-black pb-20">
      <div className="bg-gradient-to-b from-gray-900 to-black p-4">
        <div className="flex items-center">
          <button onClick={() => navigate('/profile')} className="text-white mr-4">
            <ArrowLeftIcon size={24} />
          </button>
          <h1 className="text-white text-xl font-bold font-heading">
            Settings
          </h1>
          {saveSuccess && <motion.div initial={{
          opacity: 0,
          x: 20
        }} animate={{
          opacity: 1,
          x: 0
        }} exit={{
          opacity: 0
        }} className="ml-auto bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center">
              <CheckIcon size={12} className="mr-1" />
              Saved
            </motion.div>}
        </div>
      </div>
      <div className="p-4">
        {/* Tabs */}
        <div className="flex mb-6 bg-gray-900 rounded-lg p-1">
          <button className={`flex-1 py-2 rounded-lg text-sm font-medium ${activeTab === 'general' ? 'bg-primary text-white' : 'text-gray-400'}`} onClick={() => setActiveTab('general')}>
            General
          </button>
          <button className={`flex-1 py-2 rounded-lg text-sm font-medium ${activeTab === 'api' ? 'bg-primary text-white' : 'text-gray-400'}`} onClick={() => setActiveTab('api')}>
            API Keys
          </button>
          <button className={`flex-1 py-2 rounded-lg text-sm font-medium ${activeTab === 'data' ? 'bg-primary text-white' : 'text-gray-400'}`} onClick={() => setActiveTab('data')}>
            Data
          </button>
          <button className={`flex-1 py-2 rounded-lg text-sm font-medium ${activeTab === 'about' ? 'bg-primary text-white' : 'text-gray-400'}`} onClick={() => setActiveTab('about')}>
            About
          </button>
        </div>
        {/* General Settings */}
        {activeTab === 'general' && <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} className="space-y-4">
            <div className="bg-gray-900 rounded-xl p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <MoonIcon size={18} className="text-gray-400 mr-2" />
                  <span className="text-white">Dark Mode</span>
                </div>
                <div className={`w-12 h-6 rounded-full flex items-center cursor-pointer ${darkMode ? 'bg-primary justify-end' : 'bg-gray-700 justify-start'}`} onClick={() => setDarkMode(!darkMode)}>
                  <div className="w-5 h-5 bg-white rounded-full m-0.5"></div>
                </div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <BellIcon size={18} className="text-gray-400 mr-2" />
                  <span className="text-white">Notifications</span>
                </div>
                <div className={`w-12 h-6 rounded-full flex items-center cursor-pointer ${notifications ? 'bg-primary justify-end' : 'bg-gray-700 justify-start'}`} onClick={() => setNotifications(!notifications)}>
                  <div className="w-5 h-5 bg-white rounded-full m-0.5"></div>
                </div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <VolumeIcon size={18} className="text-gray-400 mr-2" />
                  <span className="text-white">Sounds</span>
                </div>
                <div className={`w-12 h-6 rounded-full flex items-center cursor-pointer ${sounds ? 'bg-primary justify-end' : 'bg-gray-700 justify-start'}`} onClick={() => setSounds(!sounds)}>
                  <div className="w-5 h-5 bg-white rounded-full m-0.5"></div>
                </div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <MapPinIcon size={18} className="text-gray-400 mr-2" />
                  <span className="text-white">Location Tracking</span>
                </div>
                <div className={`w-12 h-6 rounded-full flex items-center cursor-pointer ${locationTracking ? 'bg-primary justify-end' : 'bg-gray-700 justify-start'}`} onClick={() => setLocationTracking(!locationTracking)}>
                  <div className="w-5 h-5 bg-white rounded-full m-0.5"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <ImageIcon size={18} className="text-gray-400 mr-2" />
                  <span className="text-white">High Quality Images</span>
                </div>
                <div className={`w-12 h-6 rounded-full flex items-center cursor-pointer ${highQualityImages ? 'bg-primary justify-end' : 'bg-gray-700 justify-start'}`} onClick={() => setHighQualityImages(!highQualityImages)}>
                  <div className="w-5 h-5 bg-white rounded-full m-0.5"></div>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 rounded-xl p-4">
              <h3 className="text-white font-bold mb-3">
                Notification Settings
              </h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-400 text-sm">New Hotspots</span>
                    <span className="text-primary text-sm">On</span>
                  </div>
                  <ProgressBar value={100} max={100} color="primary" height="sm" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-400 text-sm">Trade Offers</span>
                    <span className="text-primary text-sm">On</span>
                  </div>
                  <ProgressBar value={100} max={100} color="primary" height="sm" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-400 text-sm">New Events</span>
                    <span className="text-primary text-sm">On</span>
                  </div>
                  <ProgressBar value={100} max={100} color="primary" height="sm" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-400 text-sm">
                      Battle Challenges
                    </span>
                    <span className="text-gray-400 text-sm">Off</span>
                  </div>
                  <ProgressBar value={0} max={100} color="gray" height="sm" />
                </div>
              </div>
            </div>
            <Button variant="primary" className="w-full" onClick={handleSaveSettings}>
              Save Settings
            </Button>
          </motion.div>}
        {/* API Keys Settings */}
        {activeTab === 'api' && <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} className="space-y-4">
            <div className="bg-gray-900 rounded-xl p-4">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-white font-bold">Car Recognition APIs</h3>
                <button className="text-primary text-sm" onClick={() => setShowApiInfo(!showApiInfo)}>
                  {showApiInfo ? 'Hide Info' : 'Show Info'}
                </button>
              </div>
              {showApiInfo && <div className="bg-gray-800 rounded-lg p-3 mb-4">
                  <h4 className="text-white font-medium flex items-center mb-2">
                    <InfoIcon size={16} className="text-primary mr-1" />
                    Recommended Free API Options
                  </h4>
                  <p className="text-gray-300 text-sm mb-2">
                    For car recognition, we recommend these free options:
                  </p>
                  <ul className="text-gray-300 text-sm space-y-2">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">1.</span>
                      <div>
                        <strong>Google Cloud Vision API:</strong> Free tier
                        includes 1,000 feature requests per month.
                        <a href="https://cloud.google.com/vision/docs/before-you-begin" target="_blank" rel="noopener noreferrer" className="text-primary block">
                          Get API key →
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">2.</span>
                      <div>
                        <strong>HuggingFace API:</strong> Free for open source
                        models.
                        <a href="https://huggingface.co/settings/tokens" target="_blank" rel="noopener noreferrer" className="text-primary block">
                          Get API key →
                        </a>
                      </div>
                    </li>
                  </ul>
                </div>}
              <div className="mb-4">
                <label className="block text-gray-400 text-sm mb-1">
                  Google Cloud Vision API Key
                </label>
                <div className="relative">
                  <input type="password" className="w-full bg-gray-800 text-white rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-primary" value={apiKeys.googleVision} onChange={e => setApiKeys({
                ...apiKeys,
                googleVision: e.target.value
              })} placeholder="Enter API key" />
                  <KeyIcon className="absolute right-3 top-2.5 text-gray-400" size={18} />
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-gray-400 text-sm mb-1">
                  HuggingFace API Key
                </label>
                <div className="relative">
                  <input type="password" className="w-full bg-gray-800 text-white rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-primary" value={apiKeys.huggingFace} onChange={e => setApiKeys({
                ...apiKeys,
                huggingFace: e.target.value
              })} placeholder="Enter API key" />
                  <KeyIcon className="absolute right-3 top-2.5 text-gray-400" size={18} />
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Adding API keys will improve car recognition accuracy. Without
                API keys, the app will use mock data for demonstration.
              </p>
              <Button variant="primary" className="w-full" onClick={handleSaveSettings}>
                Save API Keys
              </Button>
            </div>
          </motion.div>}
        {/* Data Management */}
        {activeTab === 'data' && <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} className="space-y-4">
            <div className="bg-gray-900 rounded-xl p-4">
              <h3 className="text-white font-bold mb-3">Data Management</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                  <div>
                    <h4 className="text-white font-medium">Storage Usage</h4>
                    <div className="flex items-center text-gray-400 text-sm mt-1">
                      <span>23.5 MB used</span>
                      <span className="mx-2">•</span>
                      <span>76.5 MB free</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center">
                      <span className="text-white text-xs font-bold">24%</span>
                    </div>
                  </div>
                </div>
                <button className="w-full py-3 bg-gray-800 rounded-lg text-white font-medium flex items-center justify-center">
                  <SmartphoneIcon size={18} className="mr-2" />
                  Export Collection Data
                </button>
                <button className="w-full py-3 bg-gray-800 rounded-lg text-white font-medium flex items-center justify-center">
                  <RefreshCwIcon size={18} className="mr-2" />
                  Sync with Cloud
                </button>
                <button className="w-full py-3 bg-red-500 bg-opacity-20 rounded-lg text-red-400 font-medium flex items-center justify-center">
                  Clear Local Cache
                </button>
                <button className="w-full py-3 bg-red-500 bg-opacity-20 rounded-lg text-red-400 font-medium flex items-center justify-center">
                  Reset All Data
                </button>
              </div>
            </div>
            <div className="bg-gray-900 rounded-xl p-4">
              <h3 className="text-white font-bold mb-3">Account</h3>
              <button className="w-full py-3 bg-red-500 rounded-lg text-white font-medium flex items-center justify-center" onClick={handleLogout}>
                <LogOutIcon size={18} className="mr-2" />
                Log Out
              </button>
            </div>
          </motion.div>}
        {/* About */}
        {activeTab === 'about' && <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} className="space-y-4">
            <div className="bg-gray-900 rounded-xl p-4">
              <div className="flex flex-col items-center justify-center py-4">
                <div className="w-24 h-24 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mb-4">
                  <SettingsIcon size={40} className="text-primary" />
                </div>
                <h2 className="text-white text-xl font-bold mb-1">
                  Car Collector
                </h2>
                <p className="text-gray-400">Version 1.0.0</p>
                <div className="w-full h-px bg-gray-800 my-6"></div>
                <div className="w-full space-y-4">
                  <button className="w-full py-3 bg-gray-800 rounded-lg text-white font-medium">
                    Privacy Policy
                  </button>
                  <button className="w-full py-3 bg-gray-800 rounded-lg text-white font-medium">
                    Terms of Service
                  </button>
                  <button className="w-full py-3 bg-gray-800 rounded-lg text-white font-medium">
                    Licenses
                  </button>
                </div>
                <div className="mt-6 text-center">
                  <p className="text-gray-400 text-sm">
                    © 2023 Car Collector App
                    <br />
                    All rights reserved
                  </p>
                </div>
              </div>
            </div>
          </motion.div>}
      </div>
    </div>;
};
export default SettingsPage;

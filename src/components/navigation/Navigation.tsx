import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CameraIcon, HomeIcon, MapIcon, TrophyIcon, UserIcon } from 'lucide-react';
const Navigation: React.FC = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(location.pathname);
  const tabs = [{
    path: '/',
    icon: HomeIcon,
    label: 'Home'
  }, {
    path: '/garage',
    icon: TrophyIcon,
    label: 'Garage'
  }, {
    path: '/camera',
    icon: CameraIcon,
    label: 'Capture'
  }, {
    path: '/map',
    icon: MapIcon,
    label: 'Map'
  }, {
    path: '/profile',
    icon: UserIcon,
    label: 'Profile'
  }];
  return <div className="fixed bottom-0 left-0 right-0 h-16 bg-black border-t border-gray-900 shadow-lg z-10">
      <div className="flex justify-around items-center h-full px-2">
        {tabs.map(tab => {
        const isActive = activeTab === tab.path;
        return <Link key={tab.path} to={tab.path} className="relative flex flex-col items-center justify-center w-full h-full" onClick={() => setActiveTab(tab.path)}>
              <motion.div className={`flex flex-col items-center justify-center ${isActive ? 'text-primary' : 'text-gray-500'}`} whileTap={{
            scale: 0.9
          }}>
                <tab.icon size={24} />
                <span className="text-xs mt-1">{tab.label}</span>
                {isActive && <motion.div className="absolute -bottom-1 w-12 h-1 bg-primary rounded-t-full" layoutId="activeTab" />}
              </motion.div>
            </Link>;
      })}
      </div>
    </div>;
};
export default Navigation;

import React from 'react';
import { motion } from 'framer-motion';
import { CalendarIcon, MapPinIcon, UsersIcon, StarIcon } from 'lucide-react';
import { Event } from '../../context/GameContext';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
interface EventCardProps {
  event: Event;
  onJoin: () => void;
  compact?: boolean;
}
const EventCard: React.FC<EventCardProps> = ({
  event,
  onJoin,
  compact = false
}) => {
  // Format dates
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };
  // Check if event is active
  const isActive = event.isActive && new Date(event.startDate) <= new Date() && new Date(event.endDate) >= new Date();
  // Check if event is upcoming
  const isUpcoming = event.isActive && new Date(event.startDate) > new Date();
  // Calculate days remaining
  const getDaysRemaining = () => {
    const now = new Date();
    const end = new Date(event.endDate);
    const diffTime = Math.abs(end.getTime() - now.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };
  if (compact) {
    return <motion.div className="bg-gray-800 rounded-lg overflow-hidden shadow-md" whileHover={{
      scale: 1.02
    }} initial={{
      opacity: 0,
      y: 20
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.3
    }}>
        <div className="h-24 relative">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
          <div className="absolute bottom-2 left-2">
            <Badge variant={isActive ? 'rarity' : 'default'} rarity={isActive ? 'legendary' : undefined} size="sm">
              {isActive ? 'ACTIVE' : isUpcoming ? 'UPCOMING' : 'ENDED'}
            </Badge>
          </div>
          <div className="absolute top-2 right-2">
            <Badge variant="default" size="sm" className="bg-gray-900 bg-opacity-70">
              {event.type.toUpperCase()}
            </Badge>
          </div>
        </div>
        <div className="p-3">
          <h3 className="text-white font-bold text-sm line-clamp-1">
            {event.title}
          </h3>
          <div className="flex justify-between items-center mt-2 text-xs">
            <div className="flex items-center text-gray-400">
              <CalendarIcon size={12} className="mr-1" />
              {isActive ? `${getDaysRemaining()} days left` : formatDate(event.startDate)}
            </div>
            {event.participants !== undefined && <div className="flex items-center text-gray-400">
                <UsersIcon size={12} className="mr-1" />
                {event.participants.toLocaleString()}
              </div>}
          </div>
        </div>
      </motion.div>;
  }
  return <motion.div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg" whileHover={{
    scale: 1.01
  }} initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.3
  }}>
      <div className="h-40 relative">
        <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
        <div className="absolute top-3 right-3">
          <Badge variant="default" size="md" className="bg-gray-900 bg-opacity-70">
            {event.type.toUpperCase()}
          </Badge>
        </div>
        <div className="absolute bottom-3 left-3">
          <Badge variant={isActive ? 'rarity' : 'default'} rarity={isActive ? 'legendary' : undefined}>
            {isActive ? 'ACTIVE NOW' : isUpcoming ? 'UPCOMING' : 'ENDED'}
          </Badge>
        </div>
      </div>
      <div className="p-4">
        <h2 className="text-white text-xl font-bold mb-2">{event.title}</h2>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {event.description}
        </p>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center text-gray-400 text-sm">
            <CalendarIcon size={16} className="mr-2 text-primary" />
            <div>
              <div>Starts: {formatDate(event.startDate)}</div>
              <div>Ends: {formatDate(event.endDate)}</div>
            </div>
          </div>
          {event.location && <div className="flex items-start text-gray-400 text-sm">
              <MapPinIcon size={16} className="mr-2 text-primary mt-0.5" />
              <span>{event.location.city}</span>
            </div>}
          {event.participants !== undefined && <div className="flex items-center text-gray-400 text-sm">
              <UsersIcon size={16} className="mr-2 text-primary" />
              <span>{event.participants.toLocaleString()} participants</span>
            </div>}
          {event.requiredLevel !== undefined && <div className="flex items-center text-gray-400 text-sm">
              <StarIcon size={16} className="mr-2 text-primary" />
              <span>Level {event.requiredLevel}+ required</span>
            </div>}
        </div>
        {/* Rewards */}
        <div className="bg-gray-700 rounded-lg p-3 mb-4">
          <h3 className="text-white text-sm font-bold mb-2">Rewards</h3>
          <div className="flex items-center text-gray-300 text-sm mb-2">
            <div className="bg-primary bg-opacity-20 rounded-full p-1 mr-2">
              <StarIcon size={14} className="text-primary" />
            </div>
            <span>{event.rewards.xp} XP</span>
          </div>
          {event.rewards.specialCars && event.rewards.specialCars.length > 0 && <div className="flex items-center">
                <div className="w-12 h-12 rounded-md overflow-hidden mr-2">
                  <img src={event.rewards.specialCars[0].image} alt={`${event.rewards.specialCars[0].make} ${event.rewards.specialCars[0].model}`} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-white text-xs">
                    {event.rewards.specialCars[0].make}{' '}
                    {event.rewards.specialCars[0].model}
                  </div>
                  <div className="flex items-center mt-1">
                    <Badge variant="rarity" rarity={event.rewards.specialCars[0].rarity} size="sm">
                      {event.rewards.specialCars[0].rarity.toUpperCase()}
                    </Badge>
                    {event.rewards.specialCars[0].serialNumber && <span className="text-gray-400 text-xs ml-2">
                        {event.rewards.specialCars[0].serialNumber}
                      </span>}
                  </div>
                </div>
              </div>}
        </div>
        <Button variant={isActive ? 'primary' : 'ghost'} className="w-full" disabled={!isActive} onClick={onJoin}>
          {isActive ? 'Join Event' : isUpcoming ? 'Coming Soon' : 'Event Ended'}
        </Button>
      </div>
    </motion.div>;
};
export default EventCard;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, CalendarIcon, MapPinIcon, TrophyIcon, FilterIcon } from 'lucide-react';
import { useGame } from '../context/GameContext';
import EventCard from '../components/events/EventCard';
import Button from '../components/ui/Button';
const EventsPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    events,
    joinEvent
  } = useGame();
  const [filterType, setFilterType] = useState<string | null>(null);
  const [showJoinedMessage, setShowJoinedMessage] = useState(false);
  const [joinedEventId, setJoinedEventId] = useState<string | null>(null);
  // Get active events
  const activeEvents = events.filter(event => event.isActive && new Date(event.startDate) <= new Date() && new Date(event.endDate) >= new Date());
  // Get upcoming events
  const upcomingEvents = events.filter(event => event.isActive && new Date(event.startDate) > new Date());
  // Apply filters
  const filteredEvents = events.filter(event => filterType === null || event.type === filterType);
  // Handle joining an event
  const handleJoinEvent = async (eventId: string) => {
    const success = await joinEvent(eventId);
    if (success) {
      setJoinedEventId(eventId);
      setShowJoinedMessage(true);
      // Hide message after 3 seconds
      setTimeout(() => {
        setShowJoinedMessage(false);
      }, 3000);
    }
  };
  return <div className="min-h-screen bg-gray-900 pb-20">
      <div className="bg-gradient-to-r from-blue-800 to-purple-800 p-4">
        <div className="flex items-center">
          <button onClick={() => navigate('/map')} className="text-white mr-4">
            <ArrowLeftIcon size={24} />
          </button>
          <h1 className="text-white text-xl font-bold font-heading">Events</h1>
        </div>
      </div>
      {/* Joined message */}
      {showJoinedMessage && joinedEventId && <motion.div initial={{
      opacity: 0,
      y: -20
    }} animate={{
      opacity: 1,
      y: 0
    }} exit={{
      opacity: 0,
      y: -20
    }} className="fixed top-20 left-0 right-0 z-50 mx-auto w-5/6 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg" style={{
      maxWidth: '400px'
    }}>
          <div className="flex items-center">
            <TrophyIcon size={20} className="mr-2" />
            <div>
              <p className="font-bold">Event Joined!</p>
              <p className="text-sm">
                You've successfully joined{' '}
                {events.find(e => e.id === joinedEventId)?.title}
              </p>
            </div>
          </div>
        </motion.div>}
      <div className="p-4">
        {/* Filter tabs */}
        <div className="flex space-x-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          <button onClick={() => setFilterType(null)} className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${filterType === null ? 'bg-primary text-white' : 'bg-gray-700 text-gray-300'}`}>
            All
          </button>
          <button onClick={() => setFilterType('weekly')} className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${filterType === 'weekly' ? 'bg-primary text-white' : 'bg-gray-700 text-gray-300'}`}>
            Weekly
          </button>
          <button onClick={() => setFilterType('special')} className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${filterType === 'special' ? 'bg-primary text-white' : 'bg-gray-700 text-gray-300'}`}>
            Special
          </button>
          <button onClick={() => setFilterType('city')} className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${filterType === 'city' ? 'bg-primary text-white' : 'bg-gray-700 text-gray-300'}`}>
            City
          </button>
          <button onClick={() => setFilterType('global')} className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${filterType === 'global' ? 'bg-primary text-white' : 'bg-gray-700 text-gray-300'}`}>
            Global
          </button>
        </div>
        {/* Active Events */}
        {activeEvents.length > 0 && filterType === null && <div className="mb-6">
            <h2 className="text-white text-lg font-bold font-heading mb-3 flex items-center">
              <CalendarIcon className="text-primary mr-2" size={18} />
              Active Events
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {activeEvents.map(event => <EventCard key={event.id} event={event} onJoin={() => handleJoinEvent(event.id)} />)}
            </div>
          </div>}
        {/* Upcoming Events */}
        {upcomingEvents.length > 0 && filterType === null && <div className="mb-6">
            <h2 className="text-white text-lg font-bold font-heading mb-3 flex items-center">
              <MapPinIcon className="text-primary mr-2" size={18} />
              Upcoming Events
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {upcomingEvents.map(event => <EventCard key={event.id} event={event} onJoin={() => handleJoinEvent(event.id)} compact />)}
            </div>
          </div>}
        {/* Filtered Events */}
        {filterType !== null && <div>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-white text-lg font-bold font-heading flex items-center">
                <FilterIcon className="text-primary mr-2" size={18} />
                {filterType.charAt(0).toUpperCase() + filterType.slice(1)}{' '}
                Events
              </h2>
              <Button variant="ghost" className="text-sm" onClick={() => setFilterType(null)}>
                Clear Filter
              </Button>
            </div>
            {filteredEvents.length > 0 ? <div className="grid grid-cols-1 gap-4">
                {filteredEvents.map(event => <EventCard key={event.id} event={event} onJoin={() => handleJoinEvent(event.id)} />)}
              </div> : <div className="text-center text-gray-400 py-8">
                No {filterType} events found.
              </div>}
          </div>}
        {/* All Events (if no filter and no active/upcoming events) */}
        {filterType === null && activeEvents.length === 0 && upcomingEvents.length === 0 && <div>
              <h2 className="text-white text-lg font-bold font-heading mb-3">
                All Events
              </h2>
              {events.length > 0 ? <div className="grid grid-cols-1 gap-4">
                  {events.map(event => <EventCard key={event.id} event={event} onJoin={() => handleJoinEvent(event.id)} />)}
                </div> : <div className="text-center text-gray-400 py-8">
                  No events available at this time. Check back later!
                </div>}
            </div>}
      </div>
    </div>;
};
export default EventsPage;

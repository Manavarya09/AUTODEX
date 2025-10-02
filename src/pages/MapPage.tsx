import React, { useEffect, useState, Fragment, Component } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle, ZoomControl } from 'react-leaflet';
import { useGame } from '../context/GameContext';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import FloatingActionButton from '../components/ui/FloatingActionButton';
import { MapPinIcon, RefreshCwIcon, CrosshairIcon, CarIcon, ZapIcon, CalendarIcon, LayersIcon, CameraIcon, CheckIcon, ChevronDownIcon, ChevronUpIcon, XIcon } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Link } from 'react-router-dom';
// Fix Leaflet icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png'
});
// Custom icons for hotspots with different sizes and colors based on rarity
const createHotspotIcon = (rarity: string, isSpecialLandmark?: boolean) => {
  const size = rarity === 'legendary' ? 36 : rarity === 'epic' ? 32 : rarity === 'rare' ? 28 : rarity === 'uncommon' ? 24 : 20;
  const className = isSpecialLandmark ? `hotspot-marker ${rarity} pulsing` : `hotspot-marker ${rarity}`;
  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div class="${className}"></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2]
  });
};
// Custom icon for user location
const createUserIcon = () => {
  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div class="w-10 h-10 bg-primary rounded-full flex items-center justify-center border-2 border-white">
        <div class="w-6 h-6 bg-white rounded-full"></div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });
};
// Custom icon for car spotting areas
const createSpottingAreaIcon = () => {
  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div class="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center border-2 border-white">
        <div class="car-icon"></div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });
};
// Custom icon for event locations
const createEventIcon = () => {
  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div class="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center border-2 border-white">
        <div class="event-icon"></div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });
};
// Component to update map center when user location changes
const SetMapCenter = ({
  center
}: {
  center: [number, number];
}) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
};
// Car spotting areas - popular locations where rare cars might appear
const carSpottingAreas = [{
  id: 'spot-1',
  name: 'Downtown Luxury Dealerships',
  description: 'High concentration of luxury car dealerships. Great for spotting new models!',
  location: [37.7892, -122.415],
  radius: 800,
  popularity: 'high',
  bestTime: 'Weekends',
  commonCars: ['BMW', 'Mercedes', 'Audi', 'Porsche']
}, {
  id: 'spot-2',
  name: 'Marina District',
  description: 'Affluent neighborhood with many exotic cars.',
  location: [37.803, -122.4382],
  radius: 600,
  popularity: 'medium',
  bestTime: 'Evenings',
  commonCars: ['Ferrari', 'Lamborghini', 'Bentley']
}, {
  id: 'spot-3',
  name: 'Tech Campus Area',
  description: 'Many tech executives with high-end electric vehicles.',
  location: [37.4834, -122.1486],
  radius: 1000,
  popularity: 'high',
  bestTime: 'Weekdays',
  commonCars: ['Tesla', 'Lucid', 'Rivian']
}, {
  id: 'spot-4',
  name: 'Sports Car Club Meetup',
  description: 'Regular car enthusiast gatherings with rare models.',
  location: [37.7713, -122.3826],
  radius: 400,
  popularity: 'very high',
  bestTime: 'Saturday mornings',
  commonCars: ['Classic cars', 'Modified sports cars', 'Rare imports']
}, {
  id: 'spot-5',
  name: 'Airport VIP Area',
  description: 'High-end cars dropping off VIP travelers.',
  location: [37.6213, -122.379],
  radius: 500,
  popularity: 'medium',
  bestTime: 'All day',
  commonCars: ['Rolls-Royce', 'Bentley', 'Mercedes S-Class']
}];
const MapPage: React.FC = () => {
  const {
    hotspots,
    cars,
    quests,
    events,
    refreshHotspots
  } = useGame();
  const [userLocation, setUserLocation] = useState<[number, number]>([37.7749, -122.4194]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeQuest, setActiveQuest] = useState<(typeof quests)[0] | null>(null);
  const [visibleLayers, setVisibleLayers] = useState({
    hotspots: true,
    cars: true,
    spottingAreas: true,
    events: true
  });
  const [selectedSpottingArea, setSelectedSpottingArea] = useState<(typeof carSpottingAreas)[0] | null>(null);
  const [mapExpanded, setMapExpanded] = useState(false);
  const [mapMode, setMapMode] = useState<'street' | 'satellite'>('street');
  // Get user location on initial load
  useEffect(() => {
    getUserLocation();
    // Get active quest (first incomplete daily quest)
    const firstQuest = quests.find(q => !q.completed && q.type === 'daily');
    if (firstQuest) {
      setActiveQuest(firstQuest);
    }
  }, [quests]);
  // Get user's current location
  const getUserLocation = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(position => {
      setUserLocation([position.coords.latitude, position.coords.longitude]);
      setLoading(false);
    }, error => {
      console.error('Error getting location:', error);
      setLoading(false);
    }, {
      enableHighAccuracy: true
    });
  };
  // Handle refresh hotspots
  const handleRefreshHotspots = async () => {
    setRefreshing(true);
    try {
      await refreshHotspots();
    } catch (error) {
      console.error('Error refreshing hotspots:', error);
    } finally {
      setRefreshing(false);
    }
  };
  // Toggle layer visibility
  const toggleLayer = (layer: keyof typeof visibleLayers) => {
    setVisibleLayers({
      ...visibleLayers,
      [layer]: !visibleLayers[layer]
    });
  };
  // Toggle map mode
  const toggleMapMode = () => {
    setMapMode(mapMode === 'street' ? 'satellite' : 'street');
  };
  // Get active events that have locations
  const activeEventsWithLocations = events.filter(event => event.isActive && event.location).map(event => ({
    ...event,
    location: event.location ? [event.location.lat || 0, event.location.lng || 0] : [0, 0]
  }));
  return <div className="min-h-screen bg-gray-900 pb-20">
      <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-4">
        <h1 className="text-white text-xl font-bold font-heading mb-2">
          Car Hotspots
        </h1>
        <p className="text-gray-400 text-sm">
          Find rare cars at special locations around you
        </p>
      </div>
      {loading ? <div className="flex items-center justify-center h-[calc(100vh-12rem)]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
          <p className="text-white ml-3">Loading map...</p>
        </div> : <div className="relative">
          <div className={`${mapExpanded ? 'h-[calc(100vh-8rem)]' : 'h-[calc(100vh-12rem)]'}`}>
            <MapContainer center={userLocation} zoom={14} style={{
          height: '100%',
          width: '100%'
        }} zoomControl={false}>
              {/* Base street map */}
              {mapMode === 'street' && <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />}
              {/* Satellite map */}
              {mapMode === 'satellite' && <TileLayer attribution='&copy; <a href="https://www.esri.com/">Esri</a>' url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" />}
              {/* Update map center when user location changes */}
              <SetMapCenter center={userLocation} />
              {/* Add zoom control */}
              <ZoomControl position="bottomright" />
              {/* User location marker */}
              <Marker position={userLocation} icon={createUserIcon()}>
                <Popup>
                  <div className="p-2">
                    <p className="font-bold">Your Location</p>
                  </div>
                </Popup>
              </Marker>
              {/* Hotspot markers */}
              {visibleLayers.hotspots && hotspots.map(hotspot => <Marker key={hotspot.id} position={[hotspot.location.lat, hotspot.location.lng]} icon={createHotspotIcon(hotspot.rarity, hotspot.isSpecialLandmark)}>
                    <Popup>
                      <div className="p-2">
                        <h3 className="font-bold text-sm">{hotspot.name}</h3>
                        <div className={`text-xs inline-block px-2 py-0.5 rounded mt-1 ${hotspot.rarity === 'legendary' ? 'bg-yellow-100 text-yellow-800' : hotspot.rarity === 'epic' ? 'bg-purple-100 text-purple-800' : hotspot.rarity === 'rare' ? 'bg-blue-100 text-blue-800' : hotspot.rarity === 'uncommon' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                          {hotspot.rarity.toUpperCase()}
                        </div>
                        <p className="text-xs mt-2">
                          {hotspot.carTypes.join(', ')} cars
                        </p>
                        <div className="text-xs mt-1 font-medium">
                          Expires in{' '}
                          {Math.floor((new Date(hotspot.expiresAt).getTime() - new Date().getTime()) / 60000)}{' '}
                          min
                        </div>
                        {hotspot.isSpecialLandmark && <div className="text-xs mt-1 text-yellow-600 font-bold">
                            Special Landmark: +{hotspot.rarityBoost}% Rarity
                            Boost
                          </div>}
                        <Button variant="primary" className="w-full mt-2 text-xs py-1" onClick={() => window.location.href = '/camera'}>
                          <CameraIcon size={12} className="mr-1" />
                          Capture Cars Here
                        </Button>
                      </div>
                    </Popup>
                  </Marker>)}
              {/* Car capture locations */}
              {visibleLayers.cars && cars.map(car => <Marker key={car.id} position={[car.captureLocation.lat, car.captureLocation.lng]}>
                    <Popup>
                      <div className="p-2">
                        <h3 className="font-bold text-sm">
                          {car.make} {car.model}
                        </h3>
                        <div className={`text-xs inline-block px-2 py-0.5 rounded mt-1 ${car.rarity === 'legendary' ? 'bg-yellow-100 text-yellow-800' : car.rarity === 'epic' ? 'bg-purple-100 text-purple-800' : car.rarity === 'rare' ? 'bg-blue-100 text-blue-800' : car.rarity === 'uncommon' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                          {car.rarity.toUpperCase()}
                        </div>
                        <div className="text-xs mt-2">
                          Captured on{' '}
                          {new Date(car.captureDate).toLocaleDateString()}
                        </div>
                        <div className="mt-2">
                          <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-24 object-cover rounded" />
                        </div>
                        <Link to={`/car/${car.id}`}>
                          <Button variant="ghost" className="w-full mt-2 text-xs py-1">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </Popup>
                  </Marker>)}
              {/* Car Spotting Areas */}
              {visibleLayers.spottingAreas && carSpottingAreas.map(area => <Fragment key={area.id}>
                    <Circle center={area.location as [number, number]} radius={area.radius} pathOptions={{
              fillColor: '#FCD34D',
              fillOpacity: 0.2,
              color: '#F59E0B',
              weight: 1
            }} eventHandlers={{
              click: () => setSelectedSpottingArea(area)
            }} />
                    <Marker position={area.location as [number, number]} icon={createSpottingAreaIcon()} eventHandlers={{
              click: () => setSelectedSpottingArea(area)
            }}>
                      <Popup>
                        <div className="p-2">
                          <h3 className="font-bold text-sm">{area.name}</h3>
                          <p className="text-xs mt-1">{area.description}</p>
                          <div className="mt-2 text-xs">
                            <div className="flex justify-between">
                              <span className="font-semibold">Popularity:</span>
                              <span className={`
                              ${area.popularity === 'very high' ? 'text-red-600' : area.popularity === 'high' ? 'text-orange-600' : area.popularity === 'medium' ? 'text-yellow-600' : 'text-blue-600'}
                            `}>
                                {area.popularity.charAt(0).toUpperCase() + area.popularity.slice(1)}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="font-semibold">Best time:</span>
                              <span>{area.bestTime}</span>
                            </div>
                          </div>
                          <div className="mt-2">
                            <span className="text-xs font-semibold">
                              Common cars:
                            </span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {area.commonCars.map((car, i) => <span key={i} className="text-xs bg-gray-200 px-1 py-0.5 rounded">
                                  {car}
                                </span>)}
                            </div>
                          </div>
                          <Button variant="primary" className="w-full mt-2 text-xs py-1" onClick={() => window.location.href = '/camera'}>
                            <CameraIcon size={12} className="mr-1" />
                            Capture Cars Here
                          </Button>
                        </div>
                      </Popup>
                    </Marker>
                  </Fragment>)}
              {/* Event Locations */}
              {visibleLayers.events && activeEventsWithLocations.map(event => <Marker key={event.id} position={event.location as [number, number]} icon={createEventIcon()}>
                    <Popup>
                      <div className="p-2">
                        <h3 className="font-bold text-sm">{event.title}</h3>
                        <p className="text-xs mt-1">{event.description}</p>
                        <div className="text-xs mt-2 font-medium">
                          Ends in{' '}
                          {Math.ceil((new Date(event.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}{' '}
                          days
                        </div>
                        {event.image && <div className="mt-2">
                            <img src={event.image} alt={event.title} className="w-full h-24 object-cover rounded" />
                          </div>}
                        <Link to="/events">
                          <Button variant="primary" className="w-full mt-2 text-xs py-1">
                            Join Event
                          </Button>
                        </Link>
                      </div>
                    </Popup>
                  </Marker>)}
            </MapContainer>
          </div>
          {/* Selected Spotting Area Details */}
          {selectedSpottingArea && <motion.div initial={{
        y: 100,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} exit={{
        y: 100,
        opacity: 0
      }} className="absolute top-4 left-4 right-4 bg-white rounded-xl p-4 shadow-lg z-[1000]">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold">{selectedSpottingArea.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedSpottingArea.description}
                  </p>
                </div>
                <button className="text-gray-400 hover:text-gray-600" onClick={() => setSelectedSpottingArea(null)}>
                  <XIcon size={20} />
                </button>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="bg-yellow-50 p-2 rounded">
                  <div className="text-xs font-semibold text-yellow-800">
                    Popularity
                  </div>
                  <div className="text-sm font-bold text-yellow-600">
                    {selectedSpottingArea.popularity.charAt(0).toUpperCase() + selectedSpottingArea.popularity.slice(1)}
                  </div>
                </div>
                <div className="bg-blue-50 p-2 rounded">
                  <div className="text-xs font-semibold text-blue-800">
                    Best Time
                  </div>
                  <div className="text-sm font-bold text-blue-600">
                    {selectedSpottingArea.bestTime}
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <div className="text-xs font-semibold text-gray-500">
                  Common Cars
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedSpottingArea.commonCars.map((car, i) => <span key={i} className="text-xs bg-gray-200 px-2 py-1 rounded-full">
                      {car}
                    </span>)}
                </div>
              </div>
              <div className="mt-3 flex space-x-2">
                <Button variant="ghost" className="flex-1 text-sm" onClick={() => setSelectedSpottingArea(null)}>
                  Close
                </Button>
                <Link to="/camera" className="flex-1">
                  <Button variant="primary" className="w-full text-sm">
                    <CameraIcon size={16} className="mr-1" />
                    Capture Cars
                  </Button>
                </Link>
              </div>
            </motion.div>}
          {/* Active quest card */}
          {!mapExpanded && <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.3,
        delay: 0.2
      }} className="absolute bottom-4 left-4 right-4 bg-gray-800 rounded-xl p-4 shadow-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-white font-bold font-heading">
                    {activeQuest ? activeQuest.title : 'Daily Quest'}
                  </h3>
                  <p className="text-gray-300 text-sm mt-1">
                    {activeQuest ? activeQuest.description : 'Complete quests to earn rewards'}
                  </p>
                </div>
                {activeQuest && <div className="bg-primary text-white text-xs rounded-full px-2 py-1">
                    +{activeQuest.reward} XP
                  </div>}
              </div>
              {activeQuest && <div className="mt-3">
                  <div className="w-full bg-gray-700 rounded-full h-2 mb-1">
                    <div className="h-full bg-primary rounded-full" style={{
              width: `${activeQuest.progress / activeQuest.target.count * 100}%`
            }}></div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 text-xs">
                      {activeQuest.progress}/{activeQuest.target.count}{' '}
                      completed
                    </span>
                    <span className="text-gray-400 text-xs">
                      Expires in{' '}
                      {Math.floor((new Date(activeQuest.expiresAt).getTime() - Date.now()) / (1000 * 60 * 60))}
                      h
                    </span>
                  </div>
                </div>}
              <button className="absolute top-2 right-2 text-gray-500 hover:text-white" onClick={() => setMapExpanded(true)}>
                <ChevronDownIcon size={20} />
              </button>
            </motion.div>}
          {mapExpanded && <button className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white rounded-full px-4 py-2 flex items-center" onClick={() => setMapExpanded(false)}>
              <ChevronUpIcon size={20} className="mr-1" />
              Show Quest
            </button>}
          {/* Layer controls */}
          <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-2 bg-gray-100 text-sm font-semibold text-center">
              Map Layers
            </div>
            <div className="p-2 space-y-2">
              <div className="flex items-center space-x-2 cursor-pointer" onClick={() => toggleLayer('hotspots')}>
                <div className={`w-4 h-4 rounded border flex items-center justify-center ${visibleLayers.hotspots ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                  {visibleLayers.hotspots && <CheckIcon size={12} className="text-white" />}
                </div>
                <span className="text-sm">Hotspots</span>
              </div>
              <div className="flex items-center space-x-2 cursor-pointer" onClick={() => toggleLayer('cars')}>
                <div className={`w-4 h-4 rounded border flex items-center justify-center ${visibleLayers.cars ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                  {visibleLayers.cars && <CheckIcon size={12} className="text-white" />}
                </div>
                <span className="text-sm">Your Cars</span>
              </div>
              <div className="flex items-center space-x-2 cursor-pointer" onClick={() => toggleLayer('spottingAreas')}>
                <div className={`w-4 h-4 rounded border flex items-center justify-center ${visibleLayers.spottingAreas ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                  {visibleLayers.spottingAreas && <CheckIcon size={12} className="text-white" />}
                </div>
                <span className="text-sm">Spotting Areas</span>
              </div>
              <div className="flex items-center space-x-2 cursor-pointer" onClick={() => toggleLayer('events')}>
                <div className={`w-4 h-4 rounded border flex items-center justify-center ${visibleLayers.events ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                  {visibleLayers.events && <CheckIcon size={12} className="text-white" />}
                </div>
                <span className="text-sm">Events</span>
              </div>
              <div className="flex items-center space-x-2 cursor-pointer pt-2 border-t border-gray-200" onClick={toggleMapMode}>
                <LayersIcon size={16} className="text-gray-500" />
                <span className="text-sm">
                  {mapMode === 'street' ? 'Satellite View' : 'Street View'}
                </span>
              </div>
            </div>
          </div>
          {/* Floating action buttons */}
          <div className="absolute bottom-24 right-4 flex flex-col space-y-3">
            <FloatingActionButton icon={<RefreshCwIcon size={20} />} onClick={handleRefreshHotspots} color="secondary" glow={true} className={refreshing ? 'animate-spin' : ''} />
            <FloatingActionButton icon={<CrosshairIcon size={20} />} onClick={getUserLocation} color="primary" />
            <FloatingActionButton icon={<CameraIcon size={20} />} onClick={() => window.location.href = '/camera'} color="success" />
          </div>
        </div>}
      {/* Custom CSS for map markers */}
      <style jsx global>{`
        .hotspot-marker {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.8);
          position: relative;
        }
        .hotspot-marker.common {
          background-color: #6b7280;
          border: 2px solid white;
        }
        .hotspot-marker.uncommon {
          background-color: #10b981;
          border: 2px solid white;
        }
        .hotspot-marker.rare {
          background-color: #3b82f6;
          border: 2px solid white;
        }
        .hotspot-marker.epic {
          background-color: #8b5cf6;
          border: 2px solid white;
        }
        .hotspot-marker.legendary {
          background-color: #f59e0b;
          border: 2px solid white;
          box-shadow: 0 0 10px rgba(245, 158, 11, 0.7);
        }
        .hotspot-marker.holographic {
          background: linear-gradient(45deg, #f59e0b, #8b5cf6, #3b82f6);
          border: 2px solid white;
          box-shadow: 0 0 15px rgba(139, 92, 246, 0.7);
        }
        .hotspot-marker.pulsing {
          animation: pulse 1.5s infinite;
        }
        .car-icon {
          width: 20px;
          height: 20px;
          background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" stroke="white"><path d="M19 17h2v-8h-6l2-5H7L5 9H1v8h2m16-2a2 2 0 1 1 0-4 2 2 0 0 1 0 4M5 17a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"/></svg>');
          background-size: contain;
          background-repeat: no-repeat;
        }
        .event-icon {
          width: 20px;
          height: 20px;
          background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" stroke="white"><path d="M19 19H5V8h14m-3-7v2H8V1H6v2H5c-1.11 0-2 .89-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-1V1m-1 11h-5v5h5v-5Z"/></svg>');
          background-size: contain;
          background-repeat: no-repeat;
        }
        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.7;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        .scan-line {
          position: absolute;
          width: 100%;
          height: 2px;
          background-color: rgba(79, 70, 229, 0.6);
          z-index: 10;
          box-shadow: 0 0 8px rgba(79, 70, 229, 0.8);
          animation: scan 2s linear infinite;
        }
        @keyframes scan {
          0% {
            top: 0;
          }
          100% {
            top: 100%;
          }
        }
      `}</style>
    </div>;
};
export default MapPage;

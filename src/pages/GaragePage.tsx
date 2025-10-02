import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchIcon, FilterIcon, HeartIcon, SlidersHorizontal, ZapIcon, SwordIcon, SparklesIcon } from 'lucide-react';
import { useGame } from '../context/GameContext';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
const GaragePage: React.FC = () => {
  const {
    cars,
    toggleFavorite
  } = useGame();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRarity, setFilterRarity] = useState<string | null>(null);
  const [filterFavorites, setFilterFavorites] = useState(false);
  const [filterBrand, setFilterBrand] = useState<string | null>(null);
  const [filterYear, setFilterYear] = useState<number | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const filtersRef = useRef<HTMLDivElement>(null);
  // Get unique car brands from collection
  const brands = Array.from(new Set(cars.map(car => car.make)));
  // Get unique years from collection
  const years = Array.from(new Set(cars.map(car => car.year))).sort((a, b) => b - a);
  const filteredCars = cars.filter(car => {
    // Search filter
    const matchesSearch = searchTerm === '' || car.make.toLowerCase().includes(searchTerm.toLowerCase()) || car.model.toLowerCase().includes(searchTerm.toLowerCase()) || car.year.toString().includes(searchTerm);
    // Rarity filter
    const matchesRarity = filterRarity === null || car.rarity === filterRarity;
    // Favorites filter
    const matchesFavorites = !filterFavorites || car.favorite === true;
    // Brand filter
    const matchesBrand = filterBrand === null || car.make === filterBrand;
    // Year filter
    const matchesYear = filterYear === null || car.year === filterYear;
    return matchesSearch && matchesRarity && matchesFavorites && matchesBrand && matchesYear;
  });
  // Sort by rarity (legendary first)
  const rarityOrder = {
    legendary: 0,
    epic: 1,
    rare: 2,
    uncommon: 3,
    common: 4
  };
  const sortedCars = [...filteredCars].sort((a, b) => {
    // First sort by favorites
    if (a.favorite && !b.favorite) return -1;
    if (!a.favorite && b.favorite) return 1;
    // Then sort by rarity
    return rarityOrder[a.rarity as keyof typeof rarityOrder] - rarityOrder[b.rarity as keyof typeof rarityOrder];
  });
  // Handle card flip
  const handleCardClick = (carId: string) => {
    // Navigate to car details is handled by Link component
  };
  // Handle favorite toggle
  const handleFavoriteToggle = (e: React.MouseEvent, carId: string) => {
    e.preventDefault(); // Prevent navigation
    e.stopPropagation(); // Prevent card flip
    toggleFavorite(carId);
  };
  // Reset all filters
  const resetFilters = () => {
    setFilterRarity(null);
    setFilterFavorites(false);
    setFilterBrand(null);
    setFilterYear(null);
    setSearchTerm('');
  };
  // Handle click outside of filters panel
  const handleClickOutside = (e: MouseEvent) => {
    if (filtersRef.current && !filtersRef.current.contains(e.target as Node)) {
      setShowFilters(false);
    }
  };
  // Add/remove event listener for click outside
  useEffect(() => {
    if (showFilters) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showFilters]);
  return <div className="min-h-screen bg-gray-900 pb-20">
      <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-4">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-white text-xl font-bold font-heading">
            My Garage
          </h1>
          <button onClick={() => setShowFilters(!showFilters)} className="bg-gray-700 p-2 rounded-lg text-white hover:bg-gray-600 transition-colors">
            <SlidersHorizontal size={20} />
          </button>
        </div>
        {/* Quick Action Buttons */}
        <div className="flex space-x-2 mb-4 overflow-x-auto scrollbar-hide">
          <Link to="/evolution" className="bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-lg px-3 py-2 flex items-center whitespace-nowrap">
            <SparklesIcon size={16} className="mr-1" />
            Evolution
          </Link>
          <Link to="/battle" className="bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-lg px-3 py-2 flex items-center whitespace-nowrap">
            <SwordIcon size={16} className="mr-1" />
            Battle
          </Link>
          <Link to="/events" className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white rounded-lg px-3 py-2 flex items-center whitespace-nowrap">
            <ZapIcon size={16} className="mr-1" />
            Events
          </Link>
        </div>
        <div className="relative mb-4">
          <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search cars..." className="w-full bg-gray-700 text-white px-10 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        </div>
        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          <button onClick={() => setFilterRarity(null)} className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${filterRarity === null ? 'bg-primary text-white' : 'bg-gray-700 text-gray-300'}`}>
            All
          </button>
          <button onClick={() => setFilterRarity('common')} className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${filterRarity === 'common' ? 'bg-rarity-common text-white' : 'bg-gray-700 text-gray-300'}`}>
            Common
          </button>
          <button onClick={() => setFilterRarity('uncommon')} className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${filterRarity === 'uncommon' ? 'bg-rarity-uncommon text-white' : 'bg-gray-700 text-gray-300'}`}>
            Uncommon
          </button>
          <button onClick={() => setFilterRarity('rare')} className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${filterRarity === 'rare' ? 'bg-rarity-rare text-white' : 'bg-gray-700 text-gray-300'}`}>
            Rare
          </button>
          <button onClick={() => setFilterRarity('epic')} className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${filterRarity === 'epic' ? 'bg-rarity-epic text-white' : 'bg-gray-700 text-gray-300'}`}>
            Epic
          </button>
          <button onClick={() => setFilterRarity('legendary')} className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${filterRarity === 'legendary' ? 'bg-rarity-legendary text-gray-900' : 'bg-gray-700 text-gray-300'}`}>
            Legendary
          </button>
          <button onClick={() => setFilterRarity('holographic')} className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${filterRarity === 'holographic' ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white' : 'bg-gray-700 text-gray-300'}`}>
            Holographic
          </button>
          <button onClick={() => setFilterFavorites(!filterFavorites)} className={`px-3 py-1 rounded-full text-sm whitespace-nowrap flex items-center ${filterFavorites ? 'bg-secondary text-white' : 'bg-gray-700 text-gray-300'}`}>
            <HeartIcon size={14} className="mr-1" /> Favorites
          </button>
        </div>
      </div>
      {/* Advanced Filters Panel */}
      <AnimatePresence>
        {showFilters && <motion.div initial={{
        opacity: 0,
        y: -20
      }} animate={{
        opacity: 1,
        y: 0
      }} exit={{
        opacity: 0,
        y: -20
      }} className="absolute top-36 right-4 z-20 bg-gray-800 rounded-xl shadow-xl p-4 w-[calc(100%-2rem)] max-w-sm" ref={filtersRef}>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-white font-medium">Advanced Filters</h3>
              <button onClick={resetFilters} className="text-xs text-primary">
                Reset All
              </button>
            </div>
            <div className="space-y-4">
              {/* Brand filter */}
              <div>
                <label className="block text-gray-400 text-sm mb-1">
                  Brand
                </label>
                <select value={filterBrand || ''} onChange={e => setFilterBrand(e.target.value || null)} className="w-full bg-gray-700 text-white px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="">All Brands</option>
                  {brands.map(brand => <option key={brand} value={brand}>
                      {brand}
                    </option>)}
                </select>
              </div>
              {/* Year filter */}
              <div>
                <label className="block text-gray-400 text-sm mb-1">Year</label>
                <select value={filterYear || ''} onChange={e => setFilterYear(e.target.value ? parseInt(e.target.value) : null)} className="w-full bg-gray-700 text-white px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="">All Years</option>
                  {years.map(year => <option key={year} value={year}>
                      {year}
                    </option>)}
                </select>
              </div>
              {/* Favorites toggle */}
              <div className="flex items-center">
                <input type="checkbox" id="favorites-filter" checked={filterFavorites} onChange={() => setFilterFavorites(!filterFavorites)} className="h-4 w-4 text-primary focus:ring-primary border-gray-600 rounded" />
                <label htmlFor="favorites-filter" className="ml-2 block text-gray-400">
                  Show only favorites
                </label>
              </div>
            </div>
          </motion.div>}
      </AnimatePresence>
      <div className="p-4">
        {sortedCars.length === 0 ? <div className="flex flex-col items-center justify-center py-12">
            <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-4">
              <FilterIcon size={36} className="text-gray-600" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">No cars found</h3>
            <p className="text-gray-400 text-center">
              {cars.length === 0 ? 'Your garage is empty. Go capture some cars!' : 'No cars match your current filters.'}
            </p>
            {cars.length > 0 && <button onClick={resetFilters} className="mt-4 bg-primary text-white px-4 py-2 rounded-lg">
                Reset Filters
              </button>}
          </div> : <div className="grid grid-cols-2 gap-4">
            {sortedCars.map((car, index) => <motion.div key={car.id} initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.3,
          delay: index * 0.05
        }} className="card-flip">
                <Link to={`/car/${car.id}`} className="block h-full">
                  <Card variant="rarity" rarity={car.rarity} onClick={() => handleCardClick(car.id)} className="h-full">
                    <div className="aspect-square relative">
                      <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
                      <div className="absolute top-2 left-2">
                        <Badge variant="rarity" rarity={car.rarity} size="sm">
                          {car.rarity.toUpperCase()}
                        </Badge>
                      </div>
                      <button onClick={e => handleFavoriteToggle(e, car.id)} className="absolute top-2 right-2 w-8 h-8 bg-gray-900 bg-opacity-50 rounded-full flex items-center justify-center">
                        <HeartIcon size={16} className={car.favorite ? 'text-red-500 fill-red-500' : 'text-white'} />
                      </button>
                    </div>
                    <div className="p-3">
                      <h3 className="text-white font-bold font-heading">
                        {car.make} {car.model}
                      </h3>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-gray-400 text-sm">
                          {car.year}
                        </span>
                        <span className="text-gray-400 text-xs">
                          Spotted {car.spotCount}x
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>)}
          </div>}
      </div>
    </div>;
};
export default GaragePage;

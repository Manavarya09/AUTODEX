import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeftIcon, RepeatIcon, SearchIcon, CheckIcon, XIcon, AlertCircleIcon, ArrowRightIcon, FilterIcon, PlusIcon, SendIcon } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { Car, Trade } from '../context/GameContext';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
const TradesPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    trades,
    cars,
    createTrade,
    acceptTrade,
    rejectTrade,
    leaderboard
  } = useGame();
  const [activeTab, setActiveTab] = useState<'active' | 'history' | 'new'>('active');
  const [selectedOfferCar, setSelectedOfferCar] = useState<Car | null>(null);
  const [selectedRequestCar, setSelectedRequestCar] = useState<Car | null>(null);
  const [selectedTrader, setSelectedTrader] = useState<(typeof leaderboard)[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [rarityFilter, setRarityFilter] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [tradePreview, setTradePreview] = useState(false);
  const [tradeSuccess, setTradeSuccess] = useState(false);
  // Filter active trades (pending only)
  const activeTrades = trades.filter(trade => trade.status === 'pending');
  // Filter trade history (accepted or rejected)
  const tradeHistory = trades.filter(trade => trade.status !== 'pending');
  // Filter cars based on search query and rarity filter
  const filteredCars = cars.filter(car => {
    const matchesSearch = searchQuery === '' || `${car.make} ${car.model}`.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRarity = rarityFilter === null || car.rarity === rarityFilter;
    return matchesSearch && matchesRarity;
  });
  // Submit new trade
  const handleSubmitTrade = () => {
    if (!selectedOfferCar || !selectedRequestCar || !selectedTrader) return;
    createTrade({
      senderId: 'player',
      senderUsername: 'You',
      senderAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      receiverId: selectedTrader.id,
      receiverUsername: selectedTrader.username,
      receiverAvatar: selectedTrader.avatar,
      offerCar: selectedOfferCar,
      requestCar: selectedRequestCar
    });
    setTradeSuccess(true);
    // Reset after showing success message
    setTimeout(() => {
      setTradeSuccess(false);
      setSelectedOfferCar(null);
      setSelectedRequestCar(null);
      setSelectedTrader(null);
      setActiveTab('active');
    }, 2000);
  };
  // Calculate trade balance
  const calculateTradeBalance = (offer: Car, request: Car) => {
    const rarityPoints = {
      common: 1,
      uncommon: 2,
      rare: 5,
      epic: 10,
      legendary: 25,
      holographic: 50
    };
    const offerPoints = rarityPoints[offer.rarity];
    const requestPoints = rarityPoints[request.rarity];
    // Calculate as a percentage where 50% is balanced
    // <50% means you're offering less, >50% means you're offering more
    const totalPoints = offerPoints + requestPoints;
    return totalPoints === 0 ? 50 : Math.round(offerPoints / totalPoints * 100);
  };
  // Get trade balance status
  const getTradeBalanceStatus = (balance: number) => {
    if (balance < 40) return {
      text: 'Poor Offer',
      color: 'text-red-500'
    };
    if (balance < 45) return {
      text: 'Below Average',
      color: 'text-orange-500'
    };
    if (balance >= 45 && balance <= 55) return {
      text: 'Fair Trade',
      color: 'text-green-500'
    };
    if (balance <= 60) return {
      text: 'Good Deal',
      color: 'text-blue-500'
    };
    return {
      text: 'Great Deal',
      color: 'text-purple-500'
    };
  };
  return <div className="min-h-screen bg-gray-900 pb-20">
      <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button onClick={() => navigate('/garage')} className="text-white mr-4">
              <ArrowLeftIcon size={24} />
            </button>
            <h1 className="text-white text-xl font-bold font-heading">
              Car Trades
            </h1>
          </div>
          {activeTab === 'new' && <button className="text-white bg-gray-700 p-2 rounded-full" onClick={() => setShowFilters(!showFilters)}>
              <FilterIcon size={20} />
            </button>}
        </div>
      </div>
      {/* Tabs */}
      <div className="p-4">
        <div className="flex bg-gray-800 rounded-lg p-1 mb-6">
          <button className={`flex-1 py-2 rounded-lg text-sm font-medium ${activeTab === 'active' ? 'bg-primary text-white' : 'text-gray-400'}`} onClick={() => {
          setActiveTab('active');
          setSelectedOfferCar(null);
          setSelectedRequestCar(null);
          setSelectedTrader(null);
        }}>
            Active
          </button>
          <button className={`flex-1 py-2 rounded-lg text-sm font-medium ${activeTab === 'history' ? 'bg-primary text-white' : 'text-gray-400'}`} onClick={() => {
          setActiveTab('history');
          setSelectedOfferCar(null);
          setSelectedRequestCar(null);
          setSelectedTrader(null);
        }}>
            History
          </button>
          <button className={`flex-1 py-2 rounded-lg text-sm font-medium ${activeTab === 'new' ? 'bg-primary text-white' : 'text-gray-400'}`} onClick={() => {
          setActiveTab('new');
          setSelectedOfferCar(null);
          setSelectedRequestCar(null);
          setSelectedTrader(null);
        }}>
            New Trade
          </button>
        </div>
        {/* Active Trades */}
        {activeTab === 'active' && <>
            {activeTrades.length > 0 ? <div className="space-y-6">
                {activeTrades.map(trade => <div key={trade.id} className="bg-gray-800 rounded-xl overflow-hidden">
                    <div className="p-3 bg-gray-700 flex justify-between items-center">
                      <div className="flex items-center">
                        <img src={trade.senderAvatar} alt={trade.senderUsername} className="w-8 h-8 rounded-full mr-2" />
                        <span className="text-white">
                          {trade.senderUsername}
                        </span>
                      </div>
                      <RepeatIcon size={20} className="text-primary mx-2" />
                      <div className="flex items-center">
                        <span className="text-white">
                          {trade.receiverUsername}
                        </span>
                        <img src={trade.receiverAvatar} alt={trade.receiverUsername} className="w-8 h-8 rounded-full ml-2" />
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-gray-400 text-sm">Offer</div>
                        <div className="text-gray-400 text-sm">Request</div>
                      </div>
                      <div className="flex">
                        <div className="flex-1 pr-2">
                          <Card variant="rarity" rarity={trade.offerCar.rarity}>
                            <div className="aspect-square">
                              <img src={trade.offerCar.image} alt={`${trade.offerCar.make} ${trade.offerCar.model}`} className="w-full h-full object-cover" />
                            </div>
                            <div className="p-2">
                              <h3 className="text-white text-sm font-medium">
                                {trade.offerCar.make} {trade.offerCar.model}
                              </h3>
                              <div className="flex justify-between items-center mt-1">
                                <span className="text-gray-400 text-xs">
                                  {trade.offerCar.year}
                                </span>
                                <Badge variant="rarity" rarity={trade.offerCar.rarity} size="xs">
                                  {trade.offerCar.rarity.toUpperCase()}
                                </Badge>
                              </div>
                            </div>
                          </Card>
                        </div>
                        <div className="flex-1 pl-2">
                          <Card variant="rarity" rarity={trade.requestCar.rarity}>
                            <div className="aspect-square">
                              <img src={trade.requestCar.image} alt={`${trade.requestCar.make} ${trade.requestCar.model}`} className="w-full h-full object-cover" />
                            </div>
                            <div className="p-2">
                              <h3 className="text-white text-sm font-medium">
                                {trade.requestCar.make} {trade.requestCar.model}
                              </h3>
                              <div className="flex justify-between items-center mt-1">
                                <span className="text-gray-400 text-xs">
                                  {trade.requestCar.year}
                                </span>
                                <Badge variant="rarity" rarity={trade.requestCar.rarity} size="xs">
                                  {trade.requestCar.rarity.toUpperCase()}
                                </Badge>
                              </div>
                            </div>
                          </Card>
                        </div>
                      </div>
                      {trade.rarityBalance !== undefined && <div className="mt-4">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-gray-400 text-sm">
                              Trade Balance
                            </span>
                            <span className={getTradeBalanceStatus(trade.rarityBalance).color + ' text-sm'}>
                              {getTradeBalanceStatus(trade.rarityBalance).text}
                            </span>
                          </div>
                          <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div className={`h-full ${trade.rarityBalance < 45 ? 'bg-red-500' : trade.rarityBalance <= 55 ? 'bg-green-500' : 'bg-blue-500'}`} style={{
                    width: `${trade.rarityBalance}%`
                  }}></div>
                          </div>
                        </div>}
                      <div className="mt-4 flex space-x-3">
                        <Button variant="ghost" className="flex-1 border border-red-500 text-red-500 hover:bg-red-500 hover:bg-opacity-10" onClick={() => rejectTrade(trade.id)}>
                          <XIcon size={18} className="mr-1" />
                          Reject
                        </Button>
                        <Button variant="primary" className="flex-1" onClick={() => acceptTrade(trade.id)}>
                          <CheckIcon size={18} className="mr-1" />
                          Accept
                        </Button>
                      </div>
                    </div>
                  </div>)}
              </div> : <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <RepeatIcon size={32} className="text-gray-600" />
                </div>
                <h3 className="text-white font-bold mb-1">No Active Trades</h3>
                <p className="text-gray-400">
                  You don't have any pending trade offers.
                </p>
                <Button variant="primary" className="mt-4" onClick={() => setActiveTab('new')}>
                  <PlusIcon size={18} className="mr-1" />
                  Create New Trade
                </Button>
              </div>}
          </>}
        {/* Trade History */}
        {activeTab === 'history' && <>
            {tradeHistory.length > 0 ? <div className="space-y-4">
                {tradeHistory.map(trade => <div key={trade.id} className="bg-gray-800 rounded-xl overflow-hidden">
                    <div className="p-3 bg-gray-700 flex justify-between items-center">
                      <div className="flex items-center">
                        <img src={trade.senderAvatar} alt={trade.senderUsername} className="w-8 h-8 rounded-full mr-2" />
                        <span className="text-white">
                          {trade.senderUsername}
                        </span>
                      </div>
                      <RepeatIcon size={20} className="text-gray-400 mx-2" />
                      <div className="flex items-center">
                        <span className="text-white">
                          {trade.receiverUsername}
                        </span>
                        <img src={trade.receiverAvatar} alt={trade.receiverUsername} className="w-8 h-8 rounded-full ml-2" />
                      </div>
                    </div>
                    <div className="p-3">
                      <div className="flex justify-between mb-2">
                        <div className="flex-1 text-center">
                          <img src={trade.offerCar.image} alt={`${trade.offerCar.make} ${trade.offerCar.model}`} className="w-16 h-16 object-cover rounded-lg mx-auto" />
                          <p className="text-white text-xs mt-1 truncate px-1">
                            {trade.offerCar.make} {trade.offerCar.model}
                          </p>
                        </div>
                        <ArrowRightIcon size={20} className="text-gray-500 self-center mx-2" />
                        <div className="flex-1 text-center">
                          <img src={trade.requestCar.image} alt={`${trade.requestCar.make} ${trade.requestCar.model}`} className="w-16 h-16 object-cover rounded-lg mx-auto" />
                          <p className="text-white text-xs mt-1 truncate px-1">
                            {trade.requestCar.make} {trade.requestCar.model}
                          </p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-gray-400 text-xs">
                          {new Date(trade.createdAt).toLocaleDateString()}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${trade.status === 'accepted' ? 'bg-green-500 bg-opacity-20 text-green-400' : 'bg-red-500 bg-opacity-20 text-red-400'}`}>
                          {trade.status.charAt(0).toUpperCase() + trade.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>)}
              </div> : <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <RepeatIcon size={32} className="text-gray-600" />
                </div>
                <h3 className="text-white font-bold mb-1">No Trade History</h3>
                <p className="text-gray-400">
                  You haven't completed any trades yet.
                </p>
                <Button variant="primary" className="mt-4" onClick={() => setActiveTab('new')}>
                  <PlusIcon size={18} className="mr-1" />
                  Create New Trade
                </Button>
              </div>}
          </>}
        {/* New Trade */}
        {activeTab === 'new' && !tradePreview && !tradeSuccess && <>
            {/* Filters */}
            <AnimatePresence>
              {showFilters && <motion.div initial={{
            height: 0,
            opacity: 0
          }} animate={{
            height: 'auto',
            opacity: 1
          }} exit={{
            height: 0,
            opacity: 0
          }} className="bg-gray-800 rounded-xl p-4 mb-4 overflow-hidden">
                  <h3 className="text-white font-bold mb-3">Filters</h3>
                  <div className="space-y-2">
                    <div>
                      <label className="text-gray-400 text-sm block mb-1">
                        Rarity
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {['common', 'uncommon', 'rare', 'epic', 'legendary', 'holographic'].map(rarity => <button key={rarity} className={`px-3 py-1 rounded-full text-xs ${rarityFilter === rarity ? 'bg-primary text-white' : 'bg-gray-700 text-gray-300'}`} onClick={() => setRarityFilter(rarityFilter === rarity ? null : rarity)}>
                            {rarity.charAt(0).toUpperCase() + rarity.slice(1)}
                          </button>)}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <Button variant="ghost" className="text-sm" onClick={() => {
                setRarityFilter(null);
                setSearchQuery('');
              }}>
                      Clear All
                    </Button>
                  </div>
                </motion.div>}
            </AnimatePresence>
            {/* Search */}
            <div className="relative mb-4">
              <input type="text" placeholder="Search cars..." className="w-full bg-gray-800 text-white rounded-full px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-primary" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
              <SearchIcon className="absolute left-3 top-2.5 text-gray-400" size={18} />
            </div>
            {/* Trade Steps */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedOfferCar ? 'bg-primary text-white' : 'bg-gray-700 text-gray-400'}`}>
                    <span>1</span>
                  </div>
                  <span className="text-xs text-gray-400 mt-1">Select Car</span>
                </div>
                <div className="flex-1 h-1 mx-2 bg-gray-700">
                  <div className={`h-full ${selectedOfferCar ? 'bg-primary' : ''}`}></div>
                </div>
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedRequestCar ? 'bg-primary text-white' : 'bg-gray-700 text-gray-400'}`}>
                    <span>2</span>
                  </div>
                  <span className="text-xs text-gray-400 mt-1">Request</span>
                </div>
                <div className="flex-1 h-1 mx-2 bg-gray-700">
                  <div className={`h-full ${selectedRequestCar ? 'bg-primary' : ''}`}></div>
                </div>
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedTrader ? 'bg-primary text-white' : 'bg-gray-700 text-gray-400'}`}>
                    <span>3</span>
                  </div>
                  <span className="text-xs text-gray-400 mt-1">Trader</span>
                </div>
              </div>
            </div>
            {/* Step 1: Select Your Car */}
            {!selectedOfferCar && <>
                <h2 className="text-white text-lg font-bold mb-3">
                  Select Your Car to Trade
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {filteredCars.map(car => <div key={car.id} className="cursor-pointer" onClick={() => setSelectedOfferCar(car)}>
                      <Card variant="rarity" rarity={car.rarity}>
                        <div className="aspect-square">
                          <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-2">
                          <h3 className="text-white text-sm font-medium">
                            {car.make} {car.model}
                          </h3>
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-gray-400 text-xs">
                              {car.year}
                            </span>
                            <Badge variant="rarity" rarity={car.rarity} size="xs">
                              {car.rarity.toUpperCase()}
                            </Badge>
                          </div>
                        </div>
                      </Card>
                    </div>)}
                </div>
              </>}
            {/* Step 2: Select Request Car */}
            {selectedOfferCar && !selectedRequestCar && <>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-white text-lg font-bold">
                    Request a Car
                  </h2>
                  <Button variant="ghost" className="text-sm" onClick={() => setSelectedOfferCar(null)}>
                    Back
                  </Button>
                </div>
                <div className="bg-gray-800 rounded-xl p-3 mb-4">
                  <div className="text-white text-sm mb-2">Your offer:</div>
                  <div className="flex items-center">
                    <img src={selectedOfferCar.image} alt={`${selectedOfferCar.make} ${selectedOfferCar.model}`} className="w-16 h-16 object-cover rounded-lg mr-3" />
                    <div>
                      <h3 className="text-white font-medium">
                        {selectedOfferCar.make} {selectedOfferCar.model}
                      </h3>
                      <div className="flex items-center mt-1">
                        <span className="text-gray-400 text-xs mr-2">
                          {selectedOfferCar.year}
                        </span>
                        <Badge variant="rarity" rarity={selectedOfferCar.rarity} size="xs">
                          {selectedOfferCar.rarity.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {cars.filter(car => car.id !== selectedOfferCar.id).map(car => <div key={car.id} className="cursor-pointer" onClick={() => setSelectedRequestCar(car)}>
                        <Card variant="rarity" rarity={car.rarity}>
                          <div className="aspect-square">
                            <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
                          </div>
                          <div className="p-2">
                            <h3 className="text-white text-sm font-medium">
                              {car.make} {car.model}
                            </h3>
                            <div className="flex justify-between items-center mt-1">
                              <span className="text-gray-400 text-xs">
                                {car.year}
                              </span>
                              <Badge variant="rarity" rarity={car.rarity} size="xs">
                                {car.rarity.toUpperCase()}
                              </Badge>
                            </div>
                          </div>
                        </Card>
                      </div>)}
                </div>
              </>}
            {/* Step 3: Select Trader */}
            {selectedOfferCar && selectedRequestCar && !selectedTrader && <>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-white text-lg font-bold">
                    Select Trader
                  </h2>
                  <Button variant="ghost" className="text-sm" onClick={() => setSelectedRequestCar(null)}>
                    Back
                  </Button>
                </div>
                <div className="bg-gray-800 rounded-xl p-4 mb-4">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-lg overflow-hidden mr-3">
                        <img src={selectedOfferCar.image} alt={`${selectedOfferCar.make} ${selectedOfferCar.model}`} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">Your Offer</div>
                        <div className="text-white text-sm">
                          {selectedOfferCar.make} {selectedOfferCar.model}
                        </div>
                      </div>
                    </div>
                    <RepeatIcon size={20} className="text-primary mx-3" />
                    <div className="flex items-center">
                      <div>
                        <div className="text-xs text-gray-400 text-right">
                          Requesting
                        </div>
                        <div className="text-white text-sm">
                          {selectedRequestCar.make} {selectedRequestCar.model}
                        </div>
                      </div>
                      <div className="w-12 h-12 rounded-lg overflow-hidden ml-3">
                        <img src={selectedRequestCar.image} alt={`${selectedRequestCar.make} ${selectedRequestCar.model}`} className="w-full h-full object-cover" />
                      </div>
                    </div>
                  </div>
                  {/* Trade Balance */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-gray-400 text-xs">
                        Trade Balance
                      </span>
                      <span className={getTradeBalanceStatus(calculateTradeBalance(selectedOfferCar, selectedRequestCar)).color + ' text-xs'}>
                        {getTradeBalanceStatus(calculateTradeBalance(selectedOfferCar, selectedRequestCar)).text}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className={`h-full ${calculateTradeBalance(selectedOfferCar, selectedRequestCar) < 45 ? 'bg-red-500' : calculateTradeBalance(selectedOfferCar, selectedRequestCar) <= 55 ? 'bg-green-500' : 'bg-blue-500'}`} style={{
                  width: `${calculateTradeBalance(selectedOfferCar, selectedRequestCar)}%`
                }}></div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  {leaderboard.slice(0, 5).map(trader => <div key={trader.id} className={`bg-gray-800 rounded-xl p-3 flex items-center cursor-pointer ${selectedTrader?.id === trader.id ? 'ring-2 ring-primary' : ''}`} onClick={() => setSelectedTrader(trader)}>
                      <img src={trader.avatar} alt={trader.username} className="w-12 h-12 rounded-full mr-3" />
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <h3 className="text-white font-medium">
                            {trader.username}
                          </h3>
                          <div className="text-gray-400 text-xs">
                            Level {trader.level}
                          </div>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <div className="text-gray-400 text-xs">
                            {trader.carCount} cars
                          </div>
                          <div className="text-xs px-2 py-0.5 bg-yellow-500 bg-opacity-20 text-yellow-400 rounded-full">
                            {trader.legendaryCount} Legendary
                          </div>
                        </div>
                      </div>
                    </div>)}
                </div>
                <Button variant="primary" className="w-full mt-4" disabled={!selectedTrader} onClick={() => setTradePreview(true)}>
                  <RepeatIcon size={18} className="mr-1" />
                  Review Trade
                </Button>
              </>}
          </>}
        {/* Trade Preview */}
        {tradePreview && !tradeSuccess && <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-white text-lg font-bold mb-4">Review Trade</h2>
            <div className="flex items-center justify-between mb-4">
              <div className="flex flex-col items-center">
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Your Avatar" className="w-12 h-12 rounded-full mb-1" />
                <span className="text-white text-sm">You</span>
              </div>
              <RepeatIcon size={24} className="text-primary mx-4" />
              <div className="flex flex-col items-center">
                <img src={selectedTrader?.avatar} alt={selectedTrader?.username} className="w-12 h-12 rounded-full mb-1" />
                <span className="text-white text-sm">
                  {selectedTrader?.username}
                </span>
              </div>
            </div>
            <div className="flex mb-6">
              <div className="flex-1 pr-2">
                <div className="text-center text-gray-400 text-sm mb-2">
                  Your Offer
                </div>
                <Card variant="rarity" rarity={selectedOfferCar?.rarity || 'common'}>
                  <div className="aspect-square">
                    <img src={selectedOfferCar?.image} alt={`${selectedOfferCar?.make} ${selectedOfferCar?.model}`} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-2">
                    <h3 className="text-white text-sm font-medium">
                      {selectedOfferCar?.make} {selectedOfferCar?.model}
                    </h3>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-gray-400 text-xs">
                        {selectedOfferCar?.year}
                      </span>
                      <Badge variant="rarity" rarity={selectedOfferCar?.rarity || 'common'} size="xs">
                        {(selectedOfferCar?.rarity || 'common').toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                </Card>
              </div>
              <div className="flex-1 pl-2">
                <div className="text-center text-gray-400 text-sm mb-2">
                  You Receive
                </div>
                <Card variant="rarity" rarity={selectedRequestCar?.rarity || 'common'}>
                  <div className="aspect-square">
                    <img src={selectedRequestCar?.image} alt={`${selectedRequestCar?.make} ${selectedRequestCar?.model}`} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-2">
                    <h3 className="text-white text-sm font-medium">
                      {selectedRequestCar?.make} {selectedRequestCar?.model}
                    </h3>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-gray-400 text-xs">
                        {selectedRequestCar?.year}
                      </span>
                      <Badge variant="rarity" rarity={selectedRequestCar?.rarity || 'common'} size="xs">
                        {(selectedRequestCar?.rarity || 'common').toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
            {/* Trade Balance */}
            {selectedOfferCar && selectedRequestCar && <div className="mb-6">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-gray-400 text-sm">Trade Balance</span>
                  <span className={getTradeBalanceStatus(calculateTradeBalance(selectedOfferCar, selectedRequestCar)).color}>
                    {getTradeBalanceStatus(calculateTradeBalance(selectedOfferCar, selectedRequestCar)).text}
                  </span>
                </div>
                <ProgressBar value={calculateTradeBalance(selectedOfferCar, selectedRequestCar)} max={100} color={calculateTradeBalance(selectedOfferCar, selectedRequestCar) < 45 ? 'red' : calculateTradeBalance(selectedOfferCar, selectedRequestCar) <= 55 ? 'green' : 'blue'} />
                {calculateTradeBalance(selectedOfferCar, selectedRequestCar) < 45 && <div className="mt-2 bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-3 flex items-start">
                    <AlertCircleIcon size={18} className="text-red-500 mr-2 flex-shrink-0 mt-0.5" />
                    <p className="text-red-400 text-sm">
                      This trade might be rejected because you're offering a car
                      of significantly lower value.
                    </p>
                  </div>}
              </div>}
            <div className="flex space-x-3">
              <Button variant="ghost" className="flex-1" onClick={() => setTradePreview(false)}>
                Back
              </Button>
              <Button variant="primary" className="flex-1" onClick={handleSubmitTrade}>
                <SendIcon size={18} className="mr-1" />
                Send Trade
              </Button>
            </div>
          </div>}
        {/* Trade Success */}
        {tradeSuccess && <motion.div initial={{
        scale: 0.9,
        opacity: 0
      }} animate={{
        scale: 1,
        opacity: 1
      }} className="bg-gray-800 rounded-xl p-6 text-center">
            <div className="w-16 h-16 bg-green-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckIcon size={32} className="text-green-500" />
            </div>
            <h2 className="text-white text-xl font-bold mb-2">
              Trade Offer Sent!
            </h2>
            <p className="text-gray-300 mb-4">
              Your trade offer has been sent to {selectedTrader?.username}.
              You'll be notified when they respond.
            </p>
            <Button variant="primary" className="w-full" onClick={() => {
          setSelectedOfferCar(null);
          setSelectedRequestCar(null);
          setSelectedTrader(null);
          setTradeSuccess(false);
          setTradePreview(false);
          setActiveTab('active');
        }}>
              View Active Trades
            </Button>
          </motion.div>}
      </div>
    </div>;
};
export default TradesPage;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, UsersIcon, PlusIcon, SearchIcon, TrophyIcon, CheckIcon, ShieldIcon, StarIcon } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { CarClub } from '../context/GameContext';
import Button from '../components/ui/Button';
const CarClubsPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    carClubs,
    joinCarClub,
    createCarClub
  } = useGame();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedClub, setSelectedClub] = useState<CarClub | null>(null);
  const [joinRequestSent, setJoinRequestSent] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  // Form state for creating a club
  const [clubForm, setClubForm] = useState({
    name: '',
    description: '',
    logo: 'https://images.unsplash.com/photo-1611566026373-c6c8da0ea861',
    specialties: ['Supercars'] as string[],
    members: [] as any[]
  });
  // Filter clubs based on search query
  const filteredClubs = carClubs.filter(club => club.name.toLowerCase().includes(searchQuery.toLowerCase()) || club.description.toLowerCase().includes(searchQuery.toLowerCase()) || club.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())));
  // Handle join club
  const handleJoinClub = async (clubId: string) => {
    try {
      const success = await joinCarClub(clubId);
      if (success) {
        setJoinRequestSent(true);
        setTimeout(() => {
          setJoinRequestSent(false);
          setSelectedClub(null);
        }, 2000);
      }
    } catch (error) {
      console.error('Error joining club:', error);
    }
  };
  // Handle create club
  const handleCreateClub = async () => {
    try {
      const newClub = await createCarClub({
        ...clubForm,
        members: [{
          userId: 'currentUser',
          username: 'Current User',
          avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
          role: 'owner',
          joinedAt: new Date()
        }]
      });
      if (newClub) {
        setShowCreateForm(false);
        setSelectedClub(newClub);
      }
    } catch (error) {
      console.error('Error creating club:', error);
    }
  };
  // Toggle specialty selection
  const toggleSpecialty = (specialty: string) => {
    if (clubForm.specialties.includes(specialty)) {
      setClubForm({
        ...clubForm,
        specialties: clubForm.specialties.filter(s => s !== specialty)
      });
    } else {
      setClubForm({
        ...clubForm,
        specialties: [...clubForm.specialties, specialty]
      });
    }
  };
  return <div className="min-h-screen bg-gray-900 pb-20">
      <div className="bg-gradient-to-b from-green-800 to-gray-900 p-4">
        <div className="flex items-center">
          <button onClick={() => navigate('/profile')} className="text-white mr-4">
            <ArrowLeftIcon size={24} />
          </button>
          <h1 className="text-white text-xl font-bold font-heading">
            Car Clubs
          </h1>
        </div>
      </div>
      <div className="p-4">
        {/* Search and Create */}
        <div className="flex items-center mb-6">
          <div className="relative flex-1 mr-2">
            <input type="text" placeholder="Search clubs..." className="w-full bg-gray-800 text-white rounded-full px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-green-500" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
            <SearchIcon className="absolute left-3 top-2.5 text-gray-400" size={18} />
          </div>
          <Button variant="primary" className="bg-green-600 hover:bg-green-700" onClick={() => setShowCreateForm(true)}>
            <PlusIcon size={18} className="mr-1" />
            New
          </Button>
        </div>
        {/* Selected Club Details */}
        {selectedClub && !showCreateForm && <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} exit={{
        opacity: 0
      }} className="bg-gray-800 rounded-xl p-4 mb-6">
            <div className="flex items-start mb-4">
              <div className="w-16 h-16 rounded-lg overflow-hidden mr-4">
                <img src={selectedClub.logo} alt={selectedClub.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h2 className="text-white text-lg font-bold">
                  {selectedClub.name}
                </h2>
                <div className="flex items-center text-gray-400 text-sm">
                  <UsersIcon size={14} className="mr-1" />
                  {selectedClub.members.length} members
                  <span className="mx-2">•</span>
                  <TrophyIcon size={14} className="mr-1" />
                  Level {selectedClub.level}
                </div>
                <div className="flex flex-wrap mt-2">
                  {selectedClub.specialties.map((specialty, index) => <span key={index} className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full mr-1 mb-1">
                      {specialty}
                    </span>)}
                </div>
              </div>
              <button className="text-gray-400 hover:text-white" onClick={() => setSelectedClub(null)}>
                <ArrowLeftIcon size={18} />
              </button>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              {selectedClub.description}
            </p>
            <div className="mb-4">
              <h3 className="text-white font-bold mb-2">Club Achievements</h3>
              <div className="grid grid-cols-2 gap-2">
                {selectedClub.achievements.map((achievement, index) => <div key={index} className="bg-gray-700 rounded-lg p-2 flex items-center">
                    <div className="w-8 h-8 bg-green-500 bg-opacity-20 rounded-full flex items-center justify-center mr-2">
                      <TrophyIcon size={16} className="text-green-500" />
                    </div>
                    <span className="text-white text-sm">{achievement}</span>
                  </div>)}
              </div>
            </div>
            <div className="mb-4">
              <h3 className="text-white font-bold mb-2">Members</h3>
              <div className="space-y-2">
                {selectedClub.members.map(member => <div key={member.userId} className="flex items-center">
                    <div className="w-8 h-8 rounded-full overflow-hidden mr-2">
                      <img src={member.avatar} alt={member.username} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-white text-sm flex-1">
                      {member.username}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${member.role === 'owner' ? 'bg-yellow-500 text-yellow-900' : member.role === 'admin' ? 'bg-blue-500 text-blue-900' : 'bg-gray-600 text-gray-300'}`}>
                      {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                    </span>
                  </div>)}
              </div>
            </div>
            <div className="flex justify-between">
              <Button variant="ghost" onClick={() => setSelectedClub(null)}>
                Back
              </Button>
              {joinRequestSent ? <Button variant="primary" className="bg-green-600" disabled>
                  <CheckIcon size={18} className="mr-1" />
                  Request Sent
                </Button> : <Button variant="primary" className="bg-green-600 hover:bg-green-700" onClick={() => handleJoinClub(selectedClub.id)}>
                  Join Club
                </Button>}
            </div>
          </motion.div>}
        {/* Create Club Form */}
        {showCreateForm && <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} exit={{
        opacity: 0
      }} className="bg-gray-800 rounded-xl p-4 mb-6">
            <h2 className="text-white text-lg font-bold mb-4">
              Create New Club
            </h2>
            <div className="mb-4">
              <label className="block text-gray-400 text-sm mb-1">
                Club Name
              </label>
              <input type="text" className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" value={clubForm.name} onChange={e => setClubForm({
            ...clubForm,
            name: e.target.value
          })} placeholder="Enter club name" />
            </div>
            <div className="mb-4">
              <label className="block text-gray-400 text-sm mb-1">
                Description
              </label>
              <textarea className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" value={clubForm.description} onChange={e => setClubForm({
            ...clubForm,
            description: e.target.value
          })} placeholder="Describe your club" rows={3} />
            </div>
            <div className="mb-4">
              <label className="block text-gray-400 text-sm mb-1">
                Logo URL
              </label>
              <input type="text" className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" value={clubForm.logo} onChange={e => setClubForm({
            ...clubForm,
            logo: e.target.value
          })} placeholder="https://example.com/logo.jpg" />
              {clubForm.logo && <div className="mt-2 w-16 h-16 rounded-lg overflow-hidden">
                  <img src={clubForm.logo} alt="Club Logo Preview" className="w-full h-full object-cover" />
                </div>}
            </div>
            <div className="mb-4">
              <label className="block text-gray-400 text-sm mb-1">
                Specialties
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['Supercars', 'Exotic', 'Racing', 'Vintage', 'Classic', 'Restoration', 'Electric', 'Hybrid', 'Tech', 'JDM', 'American', 'European'].map(specialty => <div key={specialty} className={`p-2 rounded-lg flex items-center cursor-pointer ${clubForm.specialties.includes(specialty) ? 'bg-green-600 bg-opacity-30 border border-green-500' : 'bg-gray-700 border border-gray-700'}`} onClick={() => toggleSpecialty(specialty)}>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center mr-2 ${clubForm.specialties.includes(specialty) ? 'border-green-500 bg-green-500' : 'border-gray-500'}`}>
                      {clubForm.specialties.includes(specialty) && <CheckIcon size={10} className="text-white" />}
                    </div>
                    <span className="text-white text-sm">{specialty}</span>
                  </div>)}
              </div>
            </div>
            <div className="flex justify-between">
              <Button variant="ghost" onClick={() => setShowCreateForm(false)}>
                Cancel
              </Button>
              <Button variant="primary" className="bg-green-600 hover:bg-green-700" onClick={handleCreateClub} disabled={!clubForm.name || !clubForm.description}>
                Create Club
              </Button>
            </div>
          </motion.div>}
        {/* Club List */}
        {!selectedClub && !showCreateForm && <>
            <h2 className="text-white text-lg font-bold mb-3 flex items-center">
              <UsersIcon className="text-green-500 mr-2" size={18} />
              Available Clubs
            </h2>
            {filteredClubs.length > 0 ? <div className="space-y-4">
                {filteredClubs.map(club => <motion.div key={club.id} className="bg-gray-800 rounded-xl p-4 cursor-pointer hover:bg-gray-700" whileHover={{
            scale: 1.02
          }} onClick={() => setSelectedClub(club)}>
                    <div className="flex items-start">
                      <div className="w-14 h-14 rounded-lg overflow-hidden mr-3">
                        <img src={club.logo} alt={club.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h3 className="text-white font-bold">{club.name}</h3>
                          <div className="flex items-center">
                            <ShieldIcon size={14} className="text-green-500 mr-1" />
                            <span className="text-green-500 text-sm">
                              Lvl {club.level}
                            </span>
                          </div>
                        </div>
                        <p className="text-gray-400 text-sm line-clamp-2 mt-1">
                          {club.description}
                        </p>
                        <div className="flex justify-between items-center mt-2">
                          <div className="flex -space-x-2">
                            {club.members.slice(0, 3).map((member, index) => <div key={index} className="w-6 h-6 rounded-full overflow-hidden border border-gray-800">
                                <img src={member.avatar} alt={member.username} className="w-full h-full object-cover" />
                              </div>)}
                            {club.members.length > 3 && <div className="w-6 h-6 rounded-full bg-gray-700 border border-gray-800 flex items-center justify-center">
                                <span className="text-white text-xs">
                                  +{club.members.length - 3}
                                </span>
                              </div>}
                          </div>
                          <div className="flex flex-wrap">
                            {club.specialties.slice(0, 2).map((specialty, index) => <span key={index} className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full ml-1 mb-1">
                                  {specialty}
                                </span>)}
                            {club.specialties.length > 2 && <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full ml-1 mb-1">
                                +{club.specialties.length - 2}
                              </span>}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>)}
              </div> : <div className="text-center py-8 text-gray-400">
                {searchQuery ? 'No clubs match your search. Try different keywords or create a new club.' : 'No clubs available. Create a new club to get started!'}
              </div>}
            <div className="mt-6 bg-gray-800 rounded-xl p-4">
              <h3 className="text-white font-bold mb-3 flex items-center">
                <StarIcon className="text-yellow-500 mr-2" size={18} />
                Club Benefits
              </h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>
                    Exclusive access to club-only events and car spawns
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>
                    Trade cars with other club members with reduced fees
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Earn club XP and level up for better rewards</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Collaborate to complete club challenges</span>
                </li>
              </ul>
            </div>
          </>}
      </div>
    </div>;
};
export default CarClubsPage;

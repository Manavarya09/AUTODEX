import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, HelpCircleIcon, BookOpenIcon, MessageSquareIcon, MailIcon, ChevronDownIcon, ChevronUpIcon, ExternalLinkIcon } from 'lucide-react';
import Button from '../components/ui/Button';
interface FaqItem {
  question: string;
  answer: string;
  isOpen?: boolean;
}
const HelpSupportPage: React.FC = () => {
  const navigate = useNavigate();
  const [faqItems, setFaqItems] = useState<FaqItem[]>([{
    question: 'How do I capture cars?',
    answer: 'To capture cars, go to the Camera page and take a photo of a car. Our AI will identify the car and add it to your collection. You can find rare cars at hotspots shown on the map.',
    isOpen: false
  }, {
    question: 'What are car rarities?',
    answer: 'Cars come in different rarities: Common, Uncommon, Rare, Epic, Legendary, and Holographic. Rarer cars have better stats and are more valuable for trading and battles.',
    isOpen: false
  }, {
    question: 'How does car evolution work?',
    answer: 'When you capture duplicate cars, they contribute to the evolution progress of the original car. Once the evolution meter is full, you can evolve the car to a higher rarity level with improved stats.',
    isOpen: false
  }, {
    question: 'How do car battles work?',
    answer: "In car battles, your car competes against another player's car based on five different stats: Speed, Power, Handling, Popularity, and Collectibility. The car that wins more stat comparisons wins the battle.",
    isOpen: false
  }, {
    question: 'What are car clubs?',
    answer: 'Car clubs are communities of players who share interests in specific types of cars. Joining a club gives you benefits like exclusive events, reduced trading fees, and club-only rewards.',
    isOpen: false
  }, {
    question: 'How do I trade cars?',
    answer: 'Go to the Trades page, select a car you want to offer, and a car you want in return. Send the trade request to another player, and they can accept or reject it.',
    isOpen: false
  }]);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
    submitted: false
  });
  // Toggle FAQ item
  const toggleFaqItem = (index: number) => {
    setFaqItems(faqItems.map((item, i) => i === index ? {
      ...item,
      isOpen: !item.isOpen
    } : item));
  };
  // Handle contact form submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send the form data to a backend
    setContactForm({
      ...contactForm,
      submitted: true
    });
    // Reset form after 2 seconds
    setTimeout(() => {
      setContactForm({
        name: '',
        email: '',
        message: '',
        submitted: false
      });
    }, 2000);
  };
  return <div className="min-h-screen bg-black pb-20">
      <div className="bg-gradient-to-b from-gray-900 to-black p-4">
        <div className="flex items-center">
          <button onClick={() => navigate('/profile')} className="text-white mr-4">
            <ArrowLeftIcon size={24} />
          </button>
          <h1 className="text-white text-xl font-bold font-heading">
            Help & Support
          </h1>
        </div>
      </div>
      <div className="p-4">
        {/* Quick Links */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-900 rounded-xl p-4 flex flex-col items-center justify-center">
            <div className="w-12 h-12 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mb-2">
              <BookOpenIcon size={24} className="text-primary" />
            </div>
            <h3 className="text-white font-medium text-center">User Guide</h3>
          </div>
          <div className="bg-gray-900 rounded-xl p-4 flex flex-col items-center justify-center">
            <div className="w-12 h-12 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mb-2">
              <MessageSquareIcon size={24} className="text-primary" />
            </div>
            <h3 className="text-white font-medium text-center">Community</h3>
          </div>
        </div>
        {/* FAQ Section */}
        <div className="bg-gray-900 rounded-xl p-4 mb-6">
          <h2 className="text-white text-lg font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqItems.map((item, index) => <div key={index} className="border-b border-gray-800 pb-3 last:border-b-0 last:pb-0">
                <button className="w-full flex justify-between items-center text-left" onClick={() => toggleFaqItem(index)}>
                  <h3 className="text-white font-medium">{item.question}</h3>
                  {item.isOpen ? <ChevronUpIcon size={18} className="text-gray-400" /> : <ChevronDownIcon size={18} className="text-gray-400" />}
                </button>
                {item.isOpen && <motion.div initial={{
              opacity: 0,
              height: 0
            }} animate={{
              opacity: 1,
              height: 'auto'
            }} exit={{
              opacity: 0,
              height: 0
            }} className="mt-2 text-gray-300 text-sm">
                    {item.answer}
                  </motion.div>}
              </div>)}
          </div>
        </div>
        {/* Contact Form */}
        <div className="bg-gray-900 rounded-xl p-4 mb-6">
          <h2 className="text-white text-lg font-bold mb-4">Contact Support</h2>
          {contactForm.submitted ? <motion.div initial={{
          opacity: 0,
          scale: 0.9
        }} animate={{
          opacity: 1,
          scale: 1
        }} className="bg-green-500 bg-opacity-20 text-green-400 p-4 rounded-lg text-center">
              <h3 className="font-bold mb-1">Message Sent!</h3>
              <p>We'll get back to you as soon as possible.</p>
            </motion.div> : <form onSubmit={handleContactSubmit}>
              <div className="mb-4">
                <label className="block text-gray-400 text-sm mb-1">
                  Your Name
                </label>
                <input type="text" className="w-full bg-gray-800 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" value={contactForm.name} onChange={e => setContactForm({
              ...contactForm,
              name: e.target.value
            })} required />
              </div>
              <div className="mb-4">
                <label className="block text-gray-400 text-sm mb-1">
                  Email Address
                </label>
                <input type="email" className="w-full bg-gray-800 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" value={contactForm.email} onChange={e => setContactForm({
              ...contactForm,
              email: e.target.value
            })} required />
              </div>
              <div className="mb-4">
                <label className="block text-gray-400 text-sm mb-1">
                  Message
                </label>
                <textarea className="w-full bg-gray-800 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" rows={4} value={contactForm.message} onChange={e => setContactForm({
              ...contactForm,
              message: e.target.value
            })} required />
              </div>
              <Button type="submit" variant="primary" className="w-full">
                <MailIcon size={18} className="mr-2" />
                Send Message
              </Button>
            </form>}
        </div>
        {/* Additional Resources */}
        <div className="bg-gray-900 rounded-xl p-4">
          <h2 className="text-white text-lg font-bold mb-4">
            Additional Resources
          </h2>
          <div className="space-y-3">
            <a href="#" className="block bg-gray-800 rounded-lg p-3 flex justify-between items-center">
              <span className="text-white">Video Tutorials</span>
              <ExternalLinkIcon size={16} className="text-primary" />
            </a>
            <a href="#" className="block bg-gray-800 rounded-lg p-3 flex justify-between items-center">
              <span className="text-white">Car Rarity Guide</span>
              <ExternalLinkIcon size={16} className="text-primary" />
            </a>
            <a href="#" className="block bg-gray-800 rounded-lg p-3 flex justify-between items-center">
              <span className="text-white">Battle Strategy Tips</span>
              <ExternalLinkIcon size={16} className="text-primary" />
            </a>
            <a href="#" className="block bg-gray-800 rounded-lg p-3 flex justify-between items-center">
              <span className="text-white">Evolution Calculator</span>
              <ExternalLinkIcon size={16} className="text-primary" />
            </a>
          </div>
        </div>
      </div>
    </div>;
};
export default HelpSupportPage;

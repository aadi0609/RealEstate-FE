import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';

const FeaturedListings = () => {
  const listings = [
    { title: 'Modern Villa', price: '$1,200', loc: 'Downtown, NY', tag: 'Trending', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800' },
    { title: 'Skyline Apartment', price: '$850', loc: 'River Side, Mia', tag: 'New', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800' },
    { title: 'Luxury Penthouse', price: '$2,500', loc: 'Central Park, NY', tag: 'Featured', img: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=800' },
    { title: 'Garden House', price: '$600', loc: 'Green Valley, CA', tag: 'Trending', img: 'https://images.unsplash.com/photo-1600047503721-91599583c4c0?auto=format&fit=crop&q=80&w=800' },
    { title: 'Lakeview Estate', price: '$4,200', loc: 'Lake Tahoe, NV', tag: 'New', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800' },
    { title: 'Sunset Condo', price: '$720', loc: 'Sunset Blvd, LA', tag: 'Featured', img: 'https://images.unsplash.com/photo-1448630360428-65ff231953e7?auto=format&fit=crop&q=80&w=800' },
  ];

  return (
    <section className="py-24 bg-[#F9F7F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-[#1A1A1A] mb-16 text-center">Explore Featured Properties</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listings.map((l, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -12 }}
              className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-50"
            >
              <div className="relative h-64">
                <img src={l.img} alt={l.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#91711B]">
                  {l.tag}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-[#1A1A1A]">{l.title}</h3>
                    <div className="flex items-center text-gray-400 text-xs mt-1">
                      <MapPin className="w-3 h-3 mr-1" />
                      {l.loc}
                    </div>
                  </div>
                  <p className="text-lg font-black text-[#91711B]">{l.price}k</p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-between">
                  <div className="flex gap-4">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">4 Bed</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase">2 Bath</span>
                  </div>
                  <button className="text-[#91711B] text-xs font-bold hover:underline">View Details</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedListings;

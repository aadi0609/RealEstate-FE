const Agents = () => {
  const agents = [
    { name: 'Alex Johnson', role: 'Senior Broker', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800' },
    { name: 'Sarah Chen', role: 'Listing Expert', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800' },
    { name: 'Michael Ross', role: 'Investment Manager', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800' },
  ];

  return (
    <section className="py-24 bg-[#F9F7F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-[#1A1A1A] mb-16">Meet Our Top Agents</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {agents.map((a, i) => (
            <div key={i} className="bg-white p-4 rounded-[40px] shadow-sm group hover:shadow-xl transition-all">
              <div className="h-72 rounded-[32px] overflow-hidden mb-6">
                <img src={a.img} alt={a.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" referrerPolicy="no-referrer" />
              </div>
              <h3 className="font-bold text-xl text-[#1A1A1A] mb-1">{a.name}</h3>
              <p className="text-[#91711B] text-sm font-medium mb-6">{a.role}</p>
              <button className="w-full py-4 border-2 border-[#91711B]/20 text-[#91711B] font-bold rounded-2xl hover:bg-[#91711B] hover:text-white transition-all">
                Contact Agent
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Agents;

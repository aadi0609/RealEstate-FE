// import { motion } from 'motion/react';

// const EnquiryPage = () => {
//   return (
//     <motion.div
//       key="enquiry"
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -20 }}
//       transition={{ duration: 0.3 }}
//       className="pt-32 pb-24 px-4 bg-white min-h-[80vh]"
//     >
//       <div className="max-w-3xl mx-auto">
//         <h2 className="text-3xl font-bold text-center text-[#1A1A1A] mb-12">Enquiry Form</h2>
        
//         <div className="bg-white border-2 border-[#91711B]/30 rounded-[40px] p-8 md:p-12 shadow-sm">
//           <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
//             <div className="space-y-2 text-left">
//               <label className="block text-sm font-bold text-[#1A1A1A] ml-2">Name</label>
//               <input 
//                 type="text" 
//                 placeholder="Name" 
//                 className="w-full border-2 border-[#91711B]/20 rounded-full py-4 px-8 text-sm outline-none focus:border-[#91711B] transition-all"
//               />
//             </div>

//             <div className="space-y-2 text-left">
//               <label className="block text-sm font-bold text-[#1A1A1A] ml-2">E-Mail</label>
//               <input 
//                 type="email" 
//                 placeholder="E-Mail" 
//                 className="w-full border-2 border-[#91711B]/20 rounded-full py-4 px-8 text-sm outline-none focus:border-[#91711B] transition-all"
//               />
//             </div>

//             <div className="space-y-2 text-left">
//               <label className="block text-sm font-bold text-[#1A1A1A] ml-2">Contact Number</label>
//               <input 
//                 type="tel" 
//                 placeholder="Contact Number" 
//                 className="w-full border-2 border-[#91711B]/20 rounded-full py-4 px-8 text-sm outline-none focus:border-[#91711B] transition-all"
//               />
//             </div>

//             <div className="space-y-2 text-left">
//               <label className="block text-sm font-bold text-[#1A1A1A] ml-2">Message</label>
//               <textarea 
//                 placeholder="Type Your Message Here" 
//                 rows="4"
//                 className="w-full border-2 border-[#91711B]/20 rounded-[32px] py-4 px-8 text-sm outline-none focus:border-[#91711B] transition-all resize-none"
//               ></textarea>
//             </div>

//             <div className="flex justify-center pt-4">
//               <button className="bg-[#91711B] text-white px-16 py-4 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#91711B]/20">
//                 Submit
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </motion.div>
//   );
// }

// export default EnquiryPage;






























import { useState } from 'react';
import { motion } from 'motion/react';

const EnquiryPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    property: '',
  });

  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('http://localhost:5000/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '', property: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <motion.div
      key="enquiry"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="pt-32 pb-24 px-4 bg-white min-h-[80vh]"
    >
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-[#1A1A1A] mb-12">Enquiry Form</h2>

        <div className="bg-white border-2 border-[#91711B]/30 rounded-[40px] p-8 md:p-12 shadow-sm">
          <form className="space-y-8" onSubmit={handleSubmit}>

            <div className="space-y-2 text-left">
              <label className="block text-sm font-bold text-[#1A1A1A] ml-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                required
                className="w-full border-2 border-[#91711B]/20 rounded-full py-4 px-8 text-sm outline-none focus:border-[#91711B] transition-all"
              />
            </div>

            <div className="space-y-2 text-left">
              <label className="block text-sm font-bold text-[#1A1A1A] ml-2">E-Mail</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="E-Mail"
                required
                className="w-full border-2 border-[#91711B]/20 rounded-full py-4 px-8 text-sm outline-none focus:border-[#91711B] transition-all"
              />
            </div>

            <div className="space-y-2 text-left">
              <label className="block text-sm font-bold text-[#1A1A1A] ml-2">Contact Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Contact Number"
                required
                className="w-full border-2 border-[#91711B]/20 rounded-full py-4 px-8 text-sm outline-none focus:border-[#91711B] transition-all"
              />
            </div>

            <div className="space-y-2 text-left">
              <label className="block text-sm font-bold text-[#1A1A1A] ml-2">Property</label>
              <input
                type="text"
                name="property"
                value={formData.property}
                onChange={handleChange}
                placeholder="Property Name (optional)"
                className="w-full border-2 border-[#91711B]/20 rounded-full py-4 px-8 text-sm outline-none focus:border-[#91711B] transition-all"
              />
            </div>

            <div className="space-y-2 text-left">
              <label className="block text-sm font-bold text-[#1A1A1A] ml-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Type Your Message Here"
                rows="4"
                required
                className="w-full border-2 border-[#91711B]/20 rounded-[32px] py-4 px-8 text-sm outline-none focus:border-[#91711B] transition-all resize-none"
              ></textarea>
            </div>

            {/* Success Message */}
            {status === 'success' && (
              <div className="text-center text-green-600 font-semibold">
                ✅ Enquiry submitted successfully! We will contact you soon.
              </div>
            )}

            {/* Error Message */}
            {status === 'error' && (
              <div className="text-center text-red-500 font-semibold">
                ❌ Something went wrong. Please try again.
              </div>
            )}

            <div className="flex justify-center pt-4">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="bg-[#91711B] text-white px-16 py-4 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#91711B]/20 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? 'Submitting...' : 'Submit'}
              </button>
            </div>

          </form>
        </div>
      </div>
    </motion.div>
  );
}

export default EnquiryPage;

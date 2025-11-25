"use client";
import React from "react";

const CarouselFallback = () => {
  return (
    <div className="w-full h-[600px] relative overflow-hidden bg-gray-900 rounded-lg">
      {/* Animated grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]">
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-gray-900"></div>
      </div>
      
      {/* Moving orbs */}
      <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-blue-500/30 rounded-full blur-xl animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-purple-500/30 rounded-full blur-xl animate-pulse-medium"></div>
      <div className="absolute bottom-1/4 left-1/3 w-24 h-24 bg-cyan-500/20 rounded-full blur-xl animate-pulse-fast"></div>

      {/* Center content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-white font-semibold text-lg">Curating Your Experience</div>
          <div className="text-gray-400 text-sm mt-2">Just a moment...</div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.2); }
        }
        @keyframes pulse-medium {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }
        @keyframes pulse-fast {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.15); }
        }
        .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
        .animate-pulse-medium { animation: pulse-medium 3s ease-in-out infinite; }
        .animate-pulse-fast { animation: pulse-fast 2.5s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default CarouselFallback;

// "use client";
// import React from "react";

// const CarouselFallback = () => {
//   return (
//     // <div className="w-full h-[600px] relative overflow-hidden bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
//     <div className="w-full h-[600px] relative overflow-hidden bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">

//     {/* Morphing blob */}
//       <div className="absolute w-64 h-64 bg-white/20 rounded-full blur-2xl animate-morph"></div>
      
//       {/* Content */}
//       <div className="relative z-10 text-center text-white">
//         <div className="text-3xl font-bold mb-4">Almost There!</div>
//         <div className="flex space-x-1 justify-center">
//           <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
//           <div className="w-2 h-2 bg-white rounded-full animate-ping" style={{animationDelay: '0.2s'}}></div>
//           <div className="w-2 h-2 bg-white rounded-full animate-ping" style={{animationDelay: '0.4s'}}></div>
//         </div>
//       </div>

//       {/* Floating particles */}
//       <div className="absolute inset-0">
//         {[...Array(15)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-2 h-2 bg-white/30 rounded-full animate-float"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 5}s`,
//               animationDuration: `${3 + Math.random() * 4}s`
//             }}
//           />
//         ))}
//       </div>

//       <style jsx>{`
//         @keyframes morph {
//           0% { border-radius: 60% 40% 30% 70%/60% 30% 70% 40%; }
//           50% { border-radius: 30% 60% 70% 40%/50% 60% 30% 60%; }
//           100% { border-radius: 60% 40% 30% 70%/60% 30% 70% 40%; }
//         }
//         @keyframes float {
//           0%, 100% { transform: translateY(0px) translateX(0px) scale(1); opacity: 0.3; }
//           50% { transform: translateY(-20px) translateX(10px) scale(1.2); opacity: 0.7; }
//         }
//         .animate-morph { 
//           animation: morph 8s ease-in-out infinite; 
//         }
//         .animate-float {
//           animation: float 6s ease-in-out infinite;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default CarouselFallback;



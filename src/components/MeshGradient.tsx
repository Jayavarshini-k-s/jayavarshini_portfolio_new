import React from 'react';

const MeshGradient: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-background">
      {/* Container with a slow rotation to make the blobs swirl */}
      <div className="absolute inset-0 w-[200vw] h-[200vh] -top-[50vh] -left-[50vw] animate-[spin_60s_linear_infinite] opacity-30">
        
        {/* Blob 1 - Cyan */}
        <div 
          className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-cyan-500 rounded-full mix-blend-screen filter blur-[100px] opacity-70 animate-[mesh-shift_10s_ease-in-out_infinite_alternate]"
        ></div>
        
        {/* Blob 2 - Purple */}
        <div 
          className="absolute top-1/3 right-1/4 w-[50vw] h-[50vw] bg-purple-600 rounded-full mix-blend-screen filter blur-[120px] opacity-60 animate-[mesh-shift_12s_ease-in-out_infinite_alternate_reverse]"
        ></div>

        {/* Blob 3 - Pink */}
        <div 
          className="absolute bottom-1/4 left-1/3 w-[45vw] h-[45vw] bg-pink-500 rounded-full mix-blend-screen filter blur-[110px] opacity-60 animate-[mesh-shift_15s_ease-in-out_infinite_alternate]"
          style={{ animationDelay: '2s' }}
        ></div>
        
        {/* Blob 4 - Indigo */}
        <div 
          className="absolute bottom-1/3 right-1/3 w-[35vw] h-[35vw] bg-indigo-500 rounded-full mix-blend-screen filter blur-[90px] opacity-50 animate-[mesh-shift_8s_ease-in-out_infinite_alternate_reverse]"
          style={{ animationDelay: '5s' }}
        ></div>
      </div>
    </div>
  );
};

export default MeshGradient;

import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import Funnel3D from './components/Funnel3D';
import DetailsPanel from './components/DetailsPanel';
import FeedbackLoop from './components/FeedbackLoop';
import Header from './components/Header';
import InsightsDashboard from './components/InsightsDashboard';

export default function App() {
  const [activeSegmentId, setActiveSegmentId] = useState<string | null>(null);

  return (
    <main className="w-full min-h-screen bg-[#050000] text-white font-sans overflow-x-hidden selection:bg-red-500/30">
      
      {/* Top Header Section - Normal Document Flow */}
      <section className="w-full pt-16 md:pt-32 pb-16 px-6 md:px-12 flex justify-center items-center z-20">
        <Header />
      </section>
      
      {/* 3D Space & Interactive Funnel */}
      <section className="relative w-full h-[80vh] min-h-[600px] max-w-[1800px] mx-auto z-10 mb-16 border-y border-white/5 bg-[#050000]">
        
        {/* The 3D Canvas */}
        <div className="absolute inset-0 z-0 pointer-events-auto">
          <Canvas 
            camera={{ position: [-3, 0, 14], fov: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            dpr={[1, 2]}
          >
            <Funnel3D 
              onHoverSegment={setActiveSegmentId}
              activeSegmentId={activeSegmentId}
            />
          </Canvas>
        </div>
        
        {/* HUD overlays layer (Details Panel and Feedback Loop) */}
        <div className="absolute inset-0 pointer-events-none z-10 w-full h-full max-w-[1600px] mx-auto">
          <DetailsPanel activeSegmentId={activeSegmentId} />
          <FeedbackLoop />
        </div>
        
      </section>
      
      {/* Scrollable Insights Section Below */}
      <InsightsDashboard />

    </main>
  );
}

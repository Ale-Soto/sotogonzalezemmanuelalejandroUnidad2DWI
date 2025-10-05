import React from 'react';

export default function AboutUs() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-950 via-blue-950 to-indigo-950 p-8 relative overflow-hidden">
      {/* Animated stars background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-1 h-1 bg-blue-200 rounded-full animate-pulse" style={{top: '10%', left: '15%', animationDelay: '0s'}}></div>
        <div className="absolute w-1 h-1 bg-blue-300 rounded-full animate-pulse" style={{top: '20%', left: '80%', animationDelay: '0.5s'}}></div>
        <div className="absolute w-1 h-1 bg-indigo-200 rounded-full animate-pulse" style={{top: '60%', left: '25%', animationDelay: '1s'}}></div>
        <div className="absolute w-1 h-1 bg-blue-400 rounded-full animate-pulse" style={{top: '80%', left: '70%', animationDelay: '1.5s'}}></div>
        <div className="absolute w-2 h-2 bg-cyan-300 rounded-full animate-pulse" style={{top: '40%', left: '90%', animationDelay: '0.7s'}}></div>
        <div className="absolute w-1 h-1 bg-blue-200 rounded-full animate-pulse" style={{top: '70%', left: '10%', animationDelay: '2s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <header className="mb-12 text-center">
          <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 mb-4">
            About Us
          </h2>
          <p className="text-lg text-blue-200 max-w-3xl mx-auto leading-relaxed">
            We combine astrophysics and machine learning to search for exoplanets across massive datasets, turning light curves into discoveries.
          </p>
        </header>

        {/* Collage Layout */}
        <div className="grid grid-cols-12 gap-4 auto-rows-[minmax(180px,auto)]">
          
          {/* Main card - top left */}
          <div className="col-span-12 md:col-span-5 md:row-span-2 bg-blue-900/30 backdrop-blur-md border border-blue-500/30 rounded-3xl p-8 shadow-2xl shadow-blue-500/20 hover:shadow-blue-400/30 transition-all duration-300 hover:scale-[1.02]">
            <h3 className="text-3xl font-bold text-blue-100 mb-4">Searching the skies with AI</h3>
            <p className="text-blue-200/80 leading-relaxed mb-6">
              Using advanced machine learning models we analyze stellar brightness time series to detect the subtle signatures of exoplanets. Our pipelines filter noise, correct systematics, and rank candidate events for follow-up.
            </p>
            <div className="flex gap-3 mt-auto">
              <img 
                src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=800&auto=format&fit=crop" 
                alt="Telescope" 
                className="rounded-2xl object-cover w-1/2 h-32 opacity-80 hover:opacity-100 transition-opacity"
              />
              <img 
                src="https://images.unsplash.com/photo-1470770903676-69b98201ea1c?q=80&w=800&auto=format&fit=crop" 
                alt="Data visualization" 
                className="rounded-2xl object-cover w-1/2 h-32 opacity-80 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>

          {/* Top right image card */}
          <div className="col-span-12 md:col-span-4 bg-indigo-900/30 backdrop-blur-md border border-indigo-500/30 rounded-3xl overflow-hidden shadow-2xl shadow-indigo-500/20 hover:scale-[1.02] transition-transform duration-300">
            <img 
              src="https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=800&auto=format&fit=crop" 
              alt="Team" 
              className="w-full h-full object-cover opacity-70 hover:opacity-90 transition-opacity"
            />
          </div>

          {/* Small card top right */}
          <div className="col-span-12 md:col-span-3 bg-gradient-to-br from-purple-900/40 to-pink-900/40 backdrop-blur-md border border-purple-500/30 rounded-3xl p-6 shadow-2xl shadow-purple-500/20 hover:shadow-purple-400/30 transition-all duration-300">
            <h5 className="text-xl font-bold text-purple-100 mb-3">From data to discovery</h5>
            <p className="text-purple-200/80 text-sm leading-relaxed">
              Our automated vetting combined with human review ensures high-confidence detections ready for publication.
            </p>
          </div>

          {/* Machine Learning card */}
          <div className="col-span-12 md:col-span-7 bg-cyan-900/30 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-8 shadow-2xl shadow-cyan-500/20 hover:shadow-cyan-400/30 transition-all duration-300 hover:scale-[1.02]">
            <h4 className="text-2xl font-bold text-cyan-100 mb-4">Machine Learning at Scale</h4>
            <p className="text-cyan-200/80 leading-relaxed">
              We train convolutional and recurrent architectures to model stellar variability and highlight transit-like dips consistent with exoplanet candidates.
            </p>
          </div>

          {/* Stats cards */}
          <div className="col-span-12 md:col-span-4 bg-blue-800/30 backdrop-blur-md border border-blue-400/30 rounded-3xl p-6 shadow-2xl shadow-blue-500/20 hover:shadow-blue-400/30 transition-all duration-300">
            <h6 className="text-xl font-bold text-blue-100 mb-3">Precision</h6>
            <p className="text-blue-200/80 text-sm leading-relaxed">
              Detecting tiny transit signals buried in stellar noise requires precise calibration and robust models.
            </p>
          </div>

          <div className="col-span-12 md:col-span-4 bg-indigo-800/30 backdrop-blur-md border border-indigo-400/30 rounded-3xl p-6 shadow-2xl shadow-indigo-500/20 hover:shadow-indigo-400/30 transition-all duration-300">
            <h6 className="text-xl font-bold text-indigo-100 mb-3">Scalability</h6>
            <p className="text-indigo-200/80 text-sm leading-relaxed">
              Our workflows process millions of light curves in parallel using cloud infrastructure.
            </p>
          </div>

          <div className="col-span-12 md:col-span-4 bg-purple-800/30 backdrop-blur-md border border-purple-400/30 rounded-3xl p-6 shadow-2xl shadow-purple-500/20 hover:shadow-purple-400/30 transition-all duration-300">
            <h6 className="text-xl font-bold text-purple-100 mb-3">Transparency</h6>
            <p className="text-purple-200/80 text-sm leading-relaxed">
              We publish model diagnostics and candidate ranking so the community can reproduce and validate results.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
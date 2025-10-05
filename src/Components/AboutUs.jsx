import React from 'react';

export default function AboutUs() {
  return (
    <section className="about-us shell mb-10">
      <header className="mb-6">
        <h2 className="text-3xl font-extrabold text-white">About Us</h2>
        <p className="mt-2 text-gray-300 max-w-2xl">We combine astrophysics and machine learning to search for exoplanets across massive datasets, turning light curves into discoveries.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        <div className="md:col-span-7 bg-gradient-to-br from-indigo-700 via-indigo-600 to-indigo-500 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-bold text-white">Searching the skies with AI</h3>
            <p className="mt-3 text-indigo-100/90 leading-relaxed">Using advanced machine learning models we analyze stellar brightness time series to detect the subtle signatures of exoplanets. Our pipelines filter noise, correct systematics, and rank candidate events for follow-up.</p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <img src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1" alt="Telescope" className="rounded-xl object-cover w-full h-28"/>
            <img src="https://images.unsplash.com/photo-1470770903676-69b98201ea1c?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=2" alt="Data visualization" className="rounded-xl object-cover w-full h-28"/>
          </div>
        </div>

        <div className="md:col-span-5 grid grid-rows-2 gap-4">
          <div className="row-span-1 bg-white/5 rounded-2xl p-4 flex flex-col justify-center">
            <h4 className="text-xl font-semibold text-white">Machine Learning at Scale</h4>
            <p className="mt-2 text-gray-300">We train convolutional and recurrent architectures to model stellar variability and highlight transit-like dips consistent with exoplanet candidates.</p>
          </div>
          <div className="row-span-1 grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=3" alt="Team" className="rounded-2xl object-cover w-full h-full"/>
            <div className="rounded-2xl bg-gradient-to-br from-purple-700 to-pink-600 p-4 flex flex-col justify-between">
              <div>
                <h5 className="text-lg font-semibold text-white">From data to discovery</h5>
                <p className="mt-2 text-indigo-100/90">Our automated vetting combined with human review ensures high-confidence detections ready for publication and follow-up observation.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-12 mt-4">
          <div className="bg-white/5 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4">
              <h6 className="text-white font-semibold">Precision</h6>
              <p className="text-gray-300 mt-2">Detecting tiny transit signals buried in stellar noise requires precise calibration and robust models.</p>
            </div>
            <div className="p-4">
              <h6 className="text-white font-semibold">Scalability</h6>
              <p className="text-gray-300 mt-2">Our workflows process millions of light curves in parallel using cloud infrastructure.</p>
            </div>
            <div className="p-4">
              <h6 className="text-white font-semibold">Transparency</h6>
              <p className="text-gray-300 mt-2">We publish model diagnostics and candidate ranking so the community can reproduce and validate results.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

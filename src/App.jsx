import React from "react";

export default function FixItPostAcademyLanding() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex flex-col items-center justify-center text-center px-6">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f')] bg-cover bg-center opacity-30"></div>
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
            FixIt Post Academy
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Mastering Film Postproduction: From Rough Cut to Release
          </p>
          <button className="px-8 py-3 bg-red-600 hover:bg-red-700 rounded-2xl text-lg font-semibold shadow-xl transition-all duration-300">
            Enroll Now
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-8 bg-black/90">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Why FixIt Post Academy?</h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Learn the complete postproduction pipeline used in professional studios. From 
            picture editing and sound design to color grading and motion graphics, this course 
            transforms raw footage into cinematic storytelling.
          </p>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-20 px-8 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Course Modules</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {["Intro to Postproduction","Editing Foundations","Sound Design & Audio Post","Color Grading","VFX & Motion Graphics","Storytelling in the Edit","Workflow & Collaboration","Portfolio & Industry Pathways"].map((module, idx) => (
              <div key={idx} className="bg-black p-6 rounded-2xl shadow-lg border border-gray-700 hover:scale-105 transition-all duration-300">
                <h3 className="text-xl font-semibold mb-2">{module}</h3>
                <p className="text-gray-400 text-sm">
                  Explore professional techniques, real studio workflow, and hands-on practice.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instructors */}
      <section className="py-20 px-8 bg-black/95">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Meet Your Instructors</h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-semibold mb-2">Lead Editor</h3>
              <p className="text-gray-400 text-sm">Expert in cinematic editing and narrative structure.</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-semibold mb-2">Colorist</h3>
              <p className="text-gray-400 text-sm">Specialist in mood, tone, and visual storytelling.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-red-700 text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to Begin Your Cinematic Journey?</h2>
        <p className="text-lg mb-8">Join FixIt Post Academy and become the editor the industry needs.</p>
        <button className="px-10 py-4 bg-black rounded-xl text-white font-semibold text-lg hover:bg-gray-800 transition-all duration-300">
          Get Started
        </button>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center bg-black text-gray-500 text-sm">
        © {new Date().getFullYear()} FixIt Post Academy. All Rights Reserved.
      </footer>
    </div>
  );
}
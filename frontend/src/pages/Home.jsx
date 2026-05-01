import React from 'react'; import { motion } from 'framer-motion'; import { Link } from 'react-router-dom'; import { Camera, Mic, MessageSquare } from 'lucide-react'
const Home = () => (
  <div className="flex flex-col gap-24 py-12">
    <section className="text-center flex flex-col items-center gap-6">
      <h1 className="text-5xl md:text-7xl font-extrabold">Understand Your <br/><span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Human Emotions</span></h1>
      <p className="max-w-2xl text-gray-400 text-lg">AI-powered wellness platform detecting facial expressions, voice, and text sentiment in real time.</p>
      <Link to="/detection" className="px-8 py-4 rounded-2xl bg-primary text-white font-bold glow-primary">Get Started</Link>
    </section>
  </div>
); export default Home

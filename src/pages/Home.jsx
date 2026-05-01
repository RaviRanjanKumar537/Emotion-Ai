import React from 'react'
import { motion } from 'framer-motion'
import { Camera, Mic, MessageSquare, Zap, Shield, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="flex flex-col gap-24 py-12">
      {/* Hero Section */}
      <section className="relative text-center flex flex-col items-center gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wider uppercase animate-float"
        >
          <Zap size={14} />
          AI-Powered Emotional Wellness
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight"
        >
          Understand Your <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary">
            Human Emotions
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl text-gray-400 text-lg md:text-xl"
        >
          EmotionAI uses multimodal artificial intelligence to detect facial expressions, voice tone, and text sentiment in real time to provide personalized mental health support.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-4"
        >
          <Link to="/detection" className="px-8 py-4 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold transition-all glow-primary active:scale-95">
            Get Started
          </Link>
          <button className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold transition-all active:scale-95">
            Learn More
          </button>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={<Camera className="text-primary" size={32} />}
          title="Facial Detection"
          description="Real-time facial expression analysis using face-api.js to identify 7 key emotions."
        />
        <FeatureCard 
          icon={<Mic className="text-secondary" size={32} />}
          title="Voice Analysis"
          description="AI-powered voice tone and stress detection through your microphone."
        />
        <FeatureCard 
          icon={<MessageSquare className="text-accent" size={32} />}
          title="Empathetic Chat"
          description="Gemini-powered chatbot that understands your mental state and responds with care."
        />
      </section>

      {/* Trust/Support Section */}
      <section className="glass rounded-3xl p-12 text-center flex flex-col items-center gap-6">
        <Heart className="text-red-500 fill-red-500" size={48} />
        <h2 className="text-3xl font-bold">Your Mental Wellness Matters</h2>
        <p className="max-w-xl text-gray-400">
          We combine cutting-edge technology with psychological insights to help you navigate stress, anxiety, and daily emotional challenges.
        </p>
        <div className="flex gap-12 mt-4 text-center">
          <div>
            <div className="text-3xl font-bold text-primary">98%</div>
            <div className="text-sm text-gray-500 uppercase tracking-widest mt-1">Accuracy</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-secondary">24/7</div>
            <div className="text-sm text-gray-500 uppercase tracking-widest mt-1">Support</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent">100%</div>
            <div className="text-sm text-gray-500 uppercase tracking-widest mt-1">Private</div>
          </div>
        </div>
      </section>
    </div>
  )
}

const FeatureCard = ({ icon, title, description }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="p-8 rounded-3xl glass flex flex-col gap-4"
  >
    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-2">
      {icon}
    </div>
    <h3 className="text-xl font-bold">{title}</h3>
    <p className="text-gray-400 leading-relaxed">
      {description}
    </p>
  </motion.div>
)

export default Home

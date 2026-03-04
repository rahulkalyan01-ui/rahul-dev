/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { 
  ShoppingCart, 
  Instagram, 
  Twitter, 
  Mail,
  Sword,
  PenTool,
  Quote,
  ArrowRight,
  Clock,
  Sparkles,
  BookOpen,
  Globe,
  Calendar,
  Hash,
  Users,
  User,
  X
} from "lucide-react";

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <motion.div 
    initial={{ opacity: 0, x: -30, filter: "blur(10px)" }}
    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
    viewport={{ once: true }}
    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    className="font-display text-[10px] tracking-[0.4em] uppercase text-gold mb-4 flex items-center gap-4"
  >
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 48 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, delay: 0.2, ease: "circOut" }}
      className="h-[1px] bg-gold shadow-[0_0_8px_rgba(201,168,76,0.5)] shimmer-gold" 
    />
    {children}
  </motion.div>
);

const Fracture = ({ top, left, rotate, speed = 0.1 }: { top: string, left: string, rotate: string, speed?: number }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (value) => value * speed);
  
  return (
    <motion.div 
      style={{ top, left, rotate, y }}
      className="fracture-line pointer-events-none opacity-30 w-[150%]" 
    />
  );
};

export default function App() {
  const [selectedChapter, setSelectedChapter] = useState<null | number>(null);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="relative z-10 min-h-screen">
      <div className="atmosphere" />
      
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 lg:px-12 py-6">
        <motion.a 
          initial={{ opacity: 0, x: -20, filter: "blur(10px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 1 }}
          href="#" 
          className="font-display text-xs tracking-[0.3em] text-gold uppercase font-bold"
        >
          Rahul Dev
        </motion.a>
        <div className="glass px-8 py-3 rounded-full hidden md:flex gap-10">
          {['book', 'characters', 'author', 'buy', 'coming', 'posts'].map((item) => (
            <a 
              key={item}
              href={`#${item}`} 
              className="text-muted hover:text-gold text-[10px] tracking-[0.2em] uppercase transition-all duration-300 hover:scale-110"
            >
              {item.replace('posts', 'blog').replace('book', 'the book')}
            </a>
          ))}
        </div>
        <motion.button
          initial={{ opacity: 0, x: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative bg-gold text-void px-6 py-2 rounded-full font-display text-[10px] tracking-widest uppercase font-bold shadow-lg shadow-gold/20 overflow-hidden group"
        >
          <span className="relative z-10">Order Now</span>
          <div className="absolute inset-0 shimmer-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.button>
      </nav>

      {/* HERO */}
      <motion.section 
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
      >
        <Fracture top="20%" left="-25%" rotate="-15deg" speed={0.2} />
        <Fracture top="70%" left="-10%" rotate="10deg" speed={-0.1} />
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="relative z-10"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20, letterSpacing: "1em" }}
            animate={{ opacity: 1, y: 0, letterSpacing: "0.5em" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="font-display text-[11px] uppercase text-gold mb-8 flex items-center justify-center gap-6"
          >
            <div className="w-12 h-[1px] bg-gold/30" />
            A New Era of Fantasy
            <div className="w-12 h-[1px] bg-gold/30" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="font-impact text-[15vw] md:text-[12vw] leading-[0.85] uppercase text-white mb-4 tracking-tighter"
          >
            Fear of the<br />
            <span className="text-edge-outline">Lost World</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="font-display text-lg md:text-2xl tracking-[0.4em] text-gold2 mb-12 uppercase font-light"
          >
            The Cracks in Time
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex flex-col md:flex-row items-center justify-center gap-8"
          >
            <motion.a 
              href="#buy" 
              whileHover={{ scale: 1.05, backgroundColor: "#c9a84c" }}
              whileTap={{ scale: 0.95 }}
              className="relative px-12 py-5 bg-white text-void font-display text-[11px] tracking-[0.2em] uppercase font-black transition-all duration-500 overflow-hidden group"
            >
              <span className="relative z-10">Enter the Void</span>
              <div className="absolute inset-0 shimmer-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.a>
            <a href="#book" className="group flex items-center gap-4 font-display text-[11px] tracking-[0.2em] uppercase text-gold/60 hover:text-gold transition-colors">
              Explore the Saga
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-gold to-transparent" />
          <span className="font-display text-[9px] tracking-[0.3em] uppercase text-gold/40">Scroll</span>
        </motion.div>
      </motion.section>

      {/* THE BOOK - SPLIT LAYOUT */}
      <section id="book" className="relative py-32 px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionLabel>The Revelation</SectionLabel>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
            Where Time<br /><span className="text-gold">Fractures</span>
          </h2>
          <div className="font-serif text-xl md:text-2xl leading-relaxed text-text/80 space-y-8 italic">
            <p className="first-letter:text-6xl first-letter:font-display first-letter:text-gold first-letter:mr-3 first-letter:float-left">
              In the shadowed streets of Velmora City, time is not what it seems. Strange fractures have begun to appear — cracks not just in the world, but in the lives of those caught between loyalty, destiny, and darkness.
            </p>
            <p>
              Fear of the Lost World follows the Chosen — bound together by fate and tested by powers far older than themselves.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-12 mt-16">
            {[
              { icon: Clock, title: "Temporal Shift", desc: "Experience a narrative that bends reality and challenges the perception of time." },
              { icon: Sparkles, title: "Ancient Power", desc: "Uncover the secrets of Ombre and the mysteries that loom over Velmora." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + (i * 0.2), duration: 0.8 }}
                className="flex items-start gap-4"
              >
                <item.icon className="w-6 h-6 text-gold shrink-0" />
                <div>
                  <h4 className="font-display text-xs tracking-widest text-white mb-2 uppercase">{item.title}</h4>
                  <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotateY: -20, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, scale: 1, rotateY: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <div className="book-3d">
            <motion.div 
              whileHover={{ scale: 1.02, rotateY: 5 }}
              transition={{ duration: 0.4 }}
              className="book-face w-[320px] h-[480px] group !p-0"
            >
              {/* Replace the src with your actual book cover image URL */}
              <img 
                src="https://picsum.photos/seed/fantasy-book/600/900" 
                alt="Fear of the Lost World Book Cover"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              <div className="absolute inset-0 border border-gold/20 pointer-events-none" />
            </motion.div>
          </div>
        </motion.div>
      </section>
      
      {/* BOOK DETAILS - COMPENDIUM */}
      <section className="py-24 px-6 lg:px-12 border-y border-white/5 bg-void/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { icon: BookOpen, label: "Genre", value: "Dark Fantasy / Mystery" },
              { icon: PenTool, label: "Author", value: "Rahul Dev" },
              { icon: Globe, label: "Language", value: "English" },
              { icon: Calendar, label: "Release", value: "March 2026" },
              { icon: Sword, label: "Series", value: "Lost World Saga" },
              { icon: Hash, label: "Format", value: "Hardcover / E-book" },
              { icon: Sparkles, label: "Publisher", value: "Velmora Press" },
              { icon: Clock, label: "Reading Time", value: "12-14 Hours" }
            ].map((detail, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-gold/50 transition-all duration-500">
                  <detail.icon className="w-5 h-5 text-gold/60 group-hover:text-gold transition-colors" />
                </div>
                <div className="font-display text-[9px] tracking-[0.3em] uppercase text-muted mb-1">{detail.label}</div>
                <div className="font-display text-xs text-white tracking-widest uppercase">{detail.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CHARACTERS - GRID */}
      <section id="characters" className="py-32 px-6 lg:px-12 bg-void">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <SectionLabel>The Chosen & The Shadows</SectionLabel>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white mt-4">Faces of Velmora</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Noe",
                title: "The Lost One",
                bio: "Jenny's younger brother whose disappearance into a temporal fracture ignited the saga. Trapped in a dimension beyond logic, he is growing stronger—and more dangerous.",
                image: "https://picsum.photos/seed/noe/600/800"
              },
              {
                name: "Jenny",
                title: "The Seeker",
                bio: "Driven by an unbreakable vow, she navigates the shadowed streets of Velmora. Her fear is masked by a fragile hope and a determination to tear the world apart to find her brother.",
                image: "https://picsum.photos/seed/jenny/600/800"
              },
              {
                name: "Dev",
                title: "The Guardian",
                bio: "A man of blueprints and structure who carries a heavy secret. While he stands as Jenny's protector, he hides a truth that pulses in the dark, far from the light of day.",
                image: "https://picsum.photos/seed/dev-profile/600/800"
              },
              {
                name: "Victoria",
                title: "The Shadow",
                bio: "A lethal fighter with hair split between jet black and silver-white. Born of a hidden bloodline and betrayal, she walks the line between dusk and dawn with cold, steady eyes.",
                image: "https://picsum.photos/seed/victoria/600/800"
              },
              {
                name: "Vorrak",
                title: "The Warrior",
                bio: "Forged not of iron, but of pain. A champion of the underground rings who joined the Chosen not to find hope, but to settle an old account with the past.",
                image: "https://picsum.photos/seed/vorrak/600/800"
              },
              {
                name: "Simus",
                title: "The Architect",
                bio: "The mysterious guide who knows the secrets of the fractures. He wears the mask of an old man to hide a youthful intent and a plan that is stepping forward right on time.",
                image: "https://picsum.photos/seed/simus/600/800"
              }
            ].map((char, i) => (
              <motion.div
                key={char.name}
                initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="group relative"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl glass mb-6">
                  <img 
                    src={char.image} 
                    alt={char.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="font-display text-[10px] tracking-[0.3em] text-gold uppercase mb-1">{char.title}</div>
                    <div className="font-display text-2xl text-white uppercase font-bold">{char.name}</div>
                  </div>
                </div>
                <p className="font-serif text-sm leading-relaxed text-muted italic group-hover:text-text transition-colors duration-500">
                  {char.bio}
                </p>
                <div className="mt-4 w-0 group-hover:w-full h-[1px] bg-gold/30 transition-all duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTERS - GRID */}
      <section id="chapters" className="py-32 px-6 lg:px-12 bg-deep relative">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <SectionLabel>The Journey</SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-4">Inside the Fractures</h2>
          <p className="text-muted mt-4 font-serif italic">Click a chapter to reveal its secrets</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {[
            { n: 1, name: 'The Lost Path', desc: 'The hour of twilight had come. The sky still glowed faintly, but the streets had already surrendered to shadow.' },
            { n: 2, name: 'The Closing Case', desc: 'Jenny’s house | Time: Night. The night was heavy with silence. Rain whispered against the windows.' },
            { n: 3, name: 'Return to the Forest', desc: 'From the edge of the city to the forest’s interior | Time: The next morning. The sun had not yet fully risen.' },
            { n: 4, name: 'A Stranger in the Crowd', desc: 'The city did not feel the same anymore. As Jenny and Dev rode back, something had shifted.' },
            { n: 5, name: 'Cracks in Time', desc: 'The old settlement, an abandoned house in Alley 27 | Time: Midnight. The city’s voices had been pulled away.' },
            { n: 6, name: 'Fractures (Inside and Outside)', desc: 'The door creaked shut behind them, leaving Jenny and Dev standing in the damp night air.' },
            { n: 7, name: 'The Bad Sister', desc: 'Time: Late night, around 1:30 AM. The rain had slowed to a thin, whispering drizzle.' },
            { n: 8, name: 'The Break-In', desc: 'The plates had been washed. The rain outside was steady now, tapping against the glass with patient fingers.' },
            { n: 9, name: 'Journey of Shadows', desc: 'Time: Same night, moving forward. The last yellow streetlight faded behind her.' },
            { n: 10, name: 'The Second Encounter', desc: 'The afternoon had faded, and the alleys of the Velmora city were draped in the last layer of sunlight.' },
            { n: 11, name: 'Storm in the Ring', desc: 'The smell of dust, sweat, and cheap liquor flowed through that underground basement like an invisible river.' },
            { n: 12, name: 'The Smell of Iron, the Sound of Rain', desc: 'The rusted chain of the gate clinked and stilled. Vorrak turned his shoulder without haste.' },
            { n: 13, name: 'Midnight, Half a Voice', desc: 'The night was thick. Inside the garage, the low hum of machines and the tap-tap-tap of rain on the tin roof.' },
            { n: 14, name: 'The Hour of Farewell', desc: 'Candles fixed to the walls flickered, dying and relighting. The smoke made the room heavy.' },
            { n: 15, name: 'The Final Battle', desc: 'The sky was choked with black clouds. Lightning split the heavens at intervals, unrolling the forest below.' },
            { n: 16, name: 'The Mirror', desc: 'The room was silent. The outside world seemed to have halted here—raindrops falling one by one on the window.' },
            { n: 17, name: 'I’m Sorry Jenny', desc: 'The night pressed heavy over the forgotten house. Victoria’s place stood hollow—walls damp, windows cracked.' },
            { n: 18, name: 'Epilogue', desc: 'The Unfinished Darkness. The rain had stopped. But in the silence that followed, the world did not feel lighter.' }
          ].map((ch, i) => (
            <motion.div 
              key={ch.n}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -10, borderColor: "rgba(201, 168, 76, 0.5)" }}
              onClick={() => setSelectedChapter(ch.n)}
              className="glass p-8 group transition-all duration-500 cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <BookOpen className="w-12 h-12 text-gold" />
              </div>
              <div className="font-display text-[10px] tracking-widest text-gold mb-4">
                {ch.n === 18 ? 'Finale' : `Chapter ${ch.n}`}
              </div>
              <h4 className="font-display text-lg text-white mb-2 group-hover:text-gold transition-colors">{ch.name}</h4>
              <p className="text-xs text-muted font-serif italic line-clamp-2">{ch.desc}</p>
              <div className="mt-4 flex items-center gap-2 text-[9px] uppercase tracking-widest text-gold/40 group-hover:text-gold transition-colors">
                Read Synopsis <ArrowRight className="w-3 h-3" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CHAPTER MODAL */}
        <AnimatePresence>
          {selectedChapter && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-void/95 backdrop-blur-xl"
              onClick={() => setSelectedChapter(null)}
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                className="glass max-w-2xl w-full p-12 relative overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent shimmer-gold" />
                
                <button 
                  onClick={() => setSelectedChapter(null)}
                  className="absolute top-6 right-6 text-muted hover:text-gold transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="font-display text-xs tracking-[0.4em] text-gold uppercase mb-6">
                  {selectedChapter === 18 ? 'The Epilogue' : `Chapter ${selectedChapter}`}
                </div>
                
                <h3 className="font-display text-3xl md:text-5xl text-white mb-8 uppercase tracking-tight">
                  {[
                    { n: 1, name: 'The Lost Path' },
                    { n: 2, name: 'The Closing Case' },
                    { n: 3, name: 'Return to the Forest' },
                    { n: 4, name: 'A Stranger in the Crowd' },
                    { n: 5, name: 'Cracks in Time' },
                    { n: 6, name: 'Fractures (Inside and Outside)' },
                    { n: 7, name: 'The Bad Sister' },
                    { n: 8, name: 'The Break-In' },
                    { n: 9, name: 'Journey of Shadows' },
                    { n: 10, name: 'The Second Encounter' },
                    { n: 11, name: 'Storm in the Ring' },
                    { n: 12, name: 'The Smell of Iron, the Sound of Rain' },
                    { n: 13, name: 'Midnight, Half a Voice' },
                    { n: 14, name: 'The Hour of Farewell' },
                    { n: 15, name: 'The Final Battle' },
                    { n: 16, name: 'The Mirror' },
                    { n: 17, name: 'I’m Sorry Jenny' },
                    { n: 18, name: 'Epilogue' }
                  ].find(c => c.n === selectedChapter)?.name}
                </h3>

                <div className="font-serif text-lg md:text-xl leading-relaxed text-text/90 italic space-y-6">
                  <p>
                    {[
                      { n: 1, desc: 'The hour of twilight had come. The sky still glowed faintly, but the streets had already surrendered to shadow. In a narrow, deserted alley, a thin boy had been surrounded by a few others. Their hands were empty, but their intent was sharper than any blade. This moment marks the beginning of a chase that leads beyond the city walls and into the heart of a terrifying mystery.' },
                      { n: 2, desc: 'Jenny’s house | Time: Night. The night was heavy with silence. Rain whispered against the windows, dripping from the edges of the roof. Inside, the air smelled of wet soil and old wood. A clock ticked somewhere deep in the quiet. Then, the front door latch shifted. A boy steps inside, drenched and exhausted, calling for a sister who may not be ready for the truth he brings.' },
                      { n: 3, desc: 'From the edge of the city to the forest’s interior | Time: The next morning. The sun had not yet fully risen. For Jenny and Dev, this was anything but ordinary. They carry a map, a flashlight, and a determination forged in a sleepless night. The boundary of the forest loomed ahead—an unsettling stillness that felt heavier than noise.' },
                      { n: 4, desc: 'The city did not feel the same anymore. As Jenny and Dev rode back from the forest, the world around them moved normally, but inside them, something had shifted. The forest had followed them. In the quiet part of the city, they encounter a stranger whose words are riddles and whose presence is a warning.' },
                      { n: 5, desc: 'The old settlement, an abandoned house in Alley 27 | Time: Midnight. The city’s voices had been pulled away by the night. Jenny and Dev stand at the mouth of the alley, the locket in Dev’s bag pulsing like a cold flute. They find a door carved with three crescent symbols, leading them into a place where time itself feels submerged.' },
                      { n: 6, desc: 'The door creaked shut behind them, leaving Jenny and Dev standing in the damp night air. The house loomed silent. They struggle to understand the stranger’s warnings. "Dusk and dawn together"? "Fire in silence"? The silence between them presses heavier than the night as they walk through the empty, rain-slicked streets.' },
                      { n: 7, desc: 'Time: Late night, around 1:30 AM. The rain had slowed to a thin, whispering drizzle. Dev’s apartment lay unnaturally still. Jenny sits by the window, feeling a heavy, pressing air. Then she hears it—a thud, slow and deliberate. A violent storm of footsteps explodes across the ceiling, leading to a nightmare that feeds on her deepest guilt.' },
                      { n: 8, desc: 'The plates had been washed. The rain outside was steady now. Jenny and Dev sit beneath a low-hanging yellow bulb, speaking in hushed tones. Then—a crash. Glass shattering in the kitchen. A figure erupts from the darkness, masked and lethal. A struggle ensues that reveals a shock of hair—half black, half silver—and a connection to the riddle.' },
                      { n: 9, desc: 'Time: Same night, moving forward. The last yellow streetlight faded behind her. A motorcycle thrums through the silence of the night. The girl with two-tone hair speeds through the mist, her face expressionless. She returns to a forgotten part of the city, to a place arranged with precision, carrying a pulsing stone free from Dev’s watch.' },
                      { n: 10, desc: 'The afternoon had faded, and the alleys of Velmora were draped in red mist. The streets were crowded yet exhausted. Dev and Jenny walk quietly, their eyes sharp. They seek the places where stolen goods are sold, led by Dev’s determination to find the girl who took everything—but left just enough to pull them where they are wanted.' },
                      { n: 11, desc: 'The smell of dust, sweat, and cheap liquor. An underground basement where the crowd screams one name: "Vorrak!" Through strobe lights and smoke, a warrior descends like war itself. He faces an agile opponent, the "Lobster Man," in a brutal match that is less about sport and more about a rhythm of pain and calculation.' },
                      { n: 12, desc: 'The Smell of Iron, the Sound of Rain. A rusted chain clinks. Vorrak stands in a garage, the tube light flickering white and harsh. Victoria arrives with two unfamiliar faces—Dev and Jenny. Wasting no time, she tells the story of Noe, the forest, and the shadow of Ombre. Vorrak listens, his mind no longer seeing fairy tales.' },
                      { n: 13, desc: 'The night was thick. Inside the garage, the low hum of machines and the tap-tap-tap of rain. Dev, Jenny, and Vorrak are half-asleep, but Victoria rises without a sound. She slips away into the rain, reaching an old flat where she speaks to a memory of her mother, revealing a power she was told to keep hidden.' },
                      { n: 14, desc: 'The Hour of Farewell. Candles flicker in a room heavy with smoke and secrets. Dev steps forward, pointing to a map. The plan is set: they will split into three routes. Simus opens an iron chest to reveal four blades—dark, silent, and etched with crescent scars. These are not ordinary weapons; they obey strength of will.' },
                      { n: 15, desc: 'The Final Battle. The sky is choked with black clouds. Lightning unrolls the forest like a dreadful map. Victoria, Dev, Jenny, and Vorrak arrive at the clearing. The Sigil of Silence is placed on a stone altar, awakening Ombre. Visions of the past and the weight of guilt threaten to break the Chosen as the world shatters.' },
                      { n: 16, desc: 'The Mirror. The room was silent. Time itself seems to have halted. Simus stands before an old mirror, his steps heavy with age. But as he removes a wig and a fake beard, a smooth skin and a firm jaw are revealed. A sharp smile forms. "Those who thought me old... will now face the truth."' },
                      { n: 17, desc: 'I’m Sorry Jenny. The night pressed heavy over Victoria’s hollow place. A mysterious figure enters. He finds the box Victoria had hidden, the stone pulsing dark and restless. His jaw tightens, his eyes hollow. "I’m sorry, Jenny..." The stone pulses in his palm, a secret hidden in the light.' },
                      { n: 18, desc: 'Epilogue: The Unfinished Darkness. The rain had stopped, but the shadows only stepped back to wait. Ombre was gone, yet the trees still whisper. A secret is being hidden—something that does not belong in the light. Jenny is left with one burning question: if Noe has not truly returned, where is he?' }
                    ].find(c => c.n === selectedChapter)?.desc}
                  </p>
                </div>

                <div className="mt-12 pt-8 border-t border-white/10 flex justify-between items-center">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full glass flex items-center justify-center">
                      <Quote className="w-3 h-3 text-gold" />
                    </div>
                    <div className="w-8 h-8 rounded-full glass flex items-center justify-center">
                      <Sparkles className="w-3 h-3 text-gold" />
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedChapter(null)}
                    className="font-display text-[10px] tracking-widest text-gold uppercase hover:text-white transition-colors"
                  >
                    Close Chronicle
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* AUTHOR - IMMERSIVE */}
      <section id="author" className="relative py-32 px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="order-2 lg:order-1"
        >
          <SectionLabel>The Architect</SectionLabel>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-8">Rahul Dev</h2>
          <div className="font-serif text-xl leading-relaxed text-text/80 space-y-6">
            <p>Rahul Dev is closely connected to the world of architecture and large-scale construction, having led housing and commercial projects with a focus on design, planning, and execution.</p>
            <p className="text-gold italic">"Blueprints are just stories waiting to be built. Novels are structures waiting to be inhabited."</p>
            <p>Fear of the Lost World is his debut fantasy novel — the first part of a larger saga that blends mystery, emotion, and cinematic adventure.</p>
          </div>
          <div className="mt-12 flex gap-6">
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass p-6 rounded-2xl text-center flex-1"
            >
              <div className="font-display text-2xl text-gold mb-1">10+</div>
              <div className="text-[9px] tracking-widest uppercase text-muted">Years Design</div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass p-6 rounded-2xl text-center flex-1"
            >
              <div className="font-display text-2xl text-gold mb-1">1st</div>
              <div className="text-[9px] tracking-widest uppercase text-muted">Debut Saga</div>
            </motion.div>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="order-1 lg:order-2 flex justify-center"
        >
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ rotateY: 10, rotateX: -5 }}
            className="relative w-full max-w-md aspect-[4/5] glass rounded-[40px] overflow-hidden group cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent z-10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <PenTool className="w-24 h-24 text-gold/10 group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="absolute bottom-10 left-10 right-10 z-20">
              <div className="font-display text-xs tracking-[0.3em] text-gold uppercase mb-2">Velmora Architect</div>
              <div className="font-display text-2xl text-white">The Creator</div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* BUY - CTA */}
      <section id="buy" className="py-32 px-6 lg:px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] rounded-full -z-10" />
        <h2 className="font-impact text-[10vw] md:text-[8vw] uppercase text-white mb-12 tracking-tighter">
          Claim Your <span className="text-edge-outline">Destiny</span>
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          {['Amazon', 'Flipkart', 'Pothi.com', 'Barnes & Noble', 'Apple Books'].map((store) => (
            <motion.a 
              key={store}
              href="#" 
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass px-10 py-5 font-display text-[10px] tracking-[0.2em] uppercase text-white hover:text-gold hover:border-gold transition-all duration-300"
            >
              {store}
            </motion.a>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <motion.footer 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="py-20 px-6 lg:px-12 border-t border-white/5"
      >
        <div className="grid md:grid-cols-3 gap-12 items-center">
          <div className="font-display text-sm tracking-[0.4em] text-gold uppercase font-black">
            Fear of the Lost World
          </div>
          <div className="flex justify-center gap-10">
            <Instagram className="w-5 h-5 text-muted hover:text-gold cursor-pointer transition-colors" />
            <Twitter className="w-5 h-5 text-muted hover:text-gold cursor-pointer transition-colors" />
            <Mail className="w-5 h-5 text-muted hover:text-gold cursor-pointer transition-colors" />
          </div>
          <div className="text-[10px] tracking-widest text-muted md:text-right uppercase">
            © 2026 Rahul Dev. All rights reserved.
          </div>
        </div>
      </motion.footer>
    </div>
  );
}

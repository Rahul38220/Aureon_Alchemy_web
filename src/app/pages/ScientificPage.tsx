import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Atom, FlaskConical, Calculator, ChevronDown } from 'lucide-react';

export function ScientificPage() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const sections = [
    {
      id: 'physics',
      title: 'Physics Integration',
      icon: Atom,
      color: '#00E5FF',
      topics: [
        {
          title: 'Electricity and Circuits',
          overview: 'Understanding how current, voltage, and resistance work in series and parallel circuits allows us to design stable and safe electrical systems.',
          application: 'Powers LEDs, fans, and sensors reliably, ensuring smooth operation of the automated classroom system.'
        },
        {
          title: 'Energy, Work, and Power',
          overview: 'Electrical energy can be converted into light or mechanical energy, and efficiency can be calculated to optimise performance.',
          application: 'Helps measure and reduce energy consumption by controlling lights and fans automatically.'
        },
        {
          title: 'Electromagnetism',
          overview: 'The interaction between electric currents and magnetic fields enables sensors to detect changes in the environment.',
          application: 'Ensures accurate detection by motion and temperature sensors for automated responses.'
        },
        {
          title: 'Waves & Radiation',
          overview: 'Light and infrared radiation can be used to detect motion and measure ambient light levels in a space.',
          application: 'PIR sensors detect occupancy, and LDR sensors adjust LED brightness for comfort and efficiency.'
        },
        {
          title: 'Pulse Width Modulation (PWM)',
          overview: 'Modulating the voltage over time allows precise control of output devices, such as fans and LEDs.',
          application: 'Adjusts fan speed and LED intensity to save energy while maintaining a comfortable classroom environment.'
        }
      ]
    },
    {
      id: 'chemistry',
      title: 'Chemistry Integration',
      icon: FlaskConical,
      color: '#2EF2B1',
      topics: [
        {
          title: 'Electrochemistry',
          overview: 'Redox reactions and chemical energy storage explain how batteries provide power to devices.',
          application: 'A 9V battery supplies energy to the microcontrollers and sensors, enabling the system to function without relying on mains electricity.'
        },
        {
          title: 'Materials Chemistry / Polymers',
          overview: 'Understanding plastics, coatings, and insulation ensures durability and safety of electrical components.',
          application: 'Wire insulation, PCB coatings, and sensor housings maintain reliability and prevent short circuits.'
        },
        {
          title: 'Environmental Chemistry',
          overview: 'Studying the environmental impact of materials and chemical processes helps reduce pollution.',
          application: "Low-toxicity and sustainable components reduce the system's carbon footprint and overall environmental impact."
        }
      ]
    },
    {
      id: 'mathematics',
      title: 'Mathematics Integration',
      icon: Calculator,
      color: '#FFB703',
      topics: [
        {
          title: 'Statistics & Data Analysis',
          overview: 'Techniques like mean, median, mode, and standard deviation help summarise and analyse datasets effectively.',
          application: "Average sensor readings and energy consumption trends are analysed to optimise the system's performance."
        },
        {
          title: 'Algebra & Logic',
          overview: 'Using equations, thresholds, and conditional logic allows decision-making based on specific parameters.',
          application: 'Determines when lights and fans should turn on, off, or adjust intensity based on sensor inputs.'
        },
        {
          title: 'Electricity & Measurement',
          overview: 'Applying Ohm\'s Law (V=IR) and Power calculations (P=VI) helps understand and manage electrical circuits.',
          application: 'Calculates current, voltage, and energy usage for LEDs and fans, ensuring safe and efficient operation.'
        },
        {
          title: 'Trigonometry',
          overview: 'Angles and distances are used to optimize placement of devices for maximum coverage.',
          application: 'Ensures sensors and LEDs are positioned for accurate detection and uniform illumination.'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0B0F14 0%, #1a1f2e 100%)' }}>
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-6 px-4 py-2 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 backdrop-blur-sm">
              <span className="text-[#00E5FF] text-sm tracking-wider" style={{ fontWeight: 600 }}>
                SCIENTIFIC INSIGHTS
              </span>
            </div>

            <h1
              className="mb-6 text-white"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.02em'
              }}
            >
              Science{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #00E5FF 0%, #2EF2B1 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Integration
              </span>
            </h1>

            <p
              className="max-w-3xl mx-auto text-white/70"
              style={{
                fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
                lineHeight: 1.7,
                fontWeight: 400
              }}
            >
              Click on each subject to explore how fundamental scientific principles power our energy management system
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Sections */}
      <section className="py-20 px-6" style={{ background: '#F5F7FA' }}>
        <div className="max-w-6xl mx-auto space-y-6">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <button
                onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                className="w-full p-8 rounded-3xl bg-white border-2 border-black/5 shadow-lg hover:shadow-xl transition-all duration-300 text-left"
                style={{
                  borderColor: expandedSection === section.id ? section.color : 'rgba(0,0,0,0.05)'
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center"
                      style={{
                        background: `${section.color}20`,
                        border: `2px solid ${section.color}40`
                      }}
                    >
                      <section.icon style={{ width: 28, height: 28, color: section.color }} />
                    </div>
                    <h2
                      className="text-[#0B0F14]"
                      style={{
                        fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                        fontWeight: 700,
                        letterSpacing: '-0.02em'
                      }}
                    >
                      {section.title}
                    </h2>
                  </div>

                  <motion.div
                    animate={{ rotate: expandedSection === section.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown style={{ width: 28, height: 28, color: section.color }} />
                  </motion.div>
                </div>
              </button>

              <AnimatePresence>
                {expandedSection === section.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 mt-4 rounded-3xl bg-white border border-black/5 shadow-lg space-y-8">
                      {section.topics.map((topic, topicIndex) => (
                        <motion.div
                          key={topicIndex}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: topicIndex * 0.1 }}
                          className="pb-8 border-b border-black/10 last:border-b-0 last:pb-0"
                        >
                          <h3
                            className="mb-4"
                            style={{
                              fontSize: '1.375rem',
                              fontWeight: 700,
                              color: section.color
                            }}
                          >
                            {topic.title}
                          </h3>

                          <div className="space-y-4">
                            <div>
                              <h4
                                className="mb-2 text-[#0B0F14]"
                                style={{
                                  fontSize: '1rem',
                                  fontWeight: 600,
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.05em'
                                }}
                              >
                                Concept Overview:
                              </h4>
                              <p
                                className="text-[#0B0F14]/80"
                                style={{
                                  fontSize: '1.0625rem',
                                  lineHeight: 1.7,
                                  fontWeight: 400
                                }}
                              >
                                {topic.overview}
                              </p>
                            </div>

                            <div>
                              <h4
                                className="mb-2 text-[#0B0F14]"
                                style={{
                                  fontSize: '1rem',
                                  fontWeight: 600,
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.05em'
                                }}
                              >
                                Project Application:
                              </h4>
                              <p
                                className="text-[#0B0F14]/80"
                                style={{
                                  fontSize: '1.0625rem',
                                  lineHeight: 1.7,
                                  fontWeight: 400
                                }}
                              >
                                {topic.application}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

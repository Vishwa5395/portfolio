import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Award, Code, Database, Globe, Server, Shield, Cpu, Terminal, Sparkles, CheckCircle2, ExternalLink } from 'lucide-react';

const Experience = () => {
  const [activeTab, setActiveTab] = useState('about');
  const [isVisible, setIsVisible] = useState(false);

  const skillCategories = [
    {
      title: 'Languages',
      icon: '💻',
      skills: [
        { name: 'Python', icon: '🐍', bg: 'hover:bg-brutal-lime hover:text-brutal-black' },
        { name: 'Java', icon: '☕', bg: 'hover:bg-brutal-yellow hover:text-brutal-black' },
        { name: 'Kotlin', icon: '📱', bg: 'hover:bg-brutal-purple hover:text-white' },
        { name: 'C++', icon: '⚡', bg: 'hover:bg-brutal-blue hover:text-white' },
        { name: 'C', icon: '🔧', bg: 'hover:bg-brutal-pink hover:text-white' },
        { name: 'JavaScript', icon: '📜', bg: 'hover:bg-brutal-yellow hover:text-brutal-black' },
        { name: 'Go', icon: '🐹', bg: 'hover:bg-brutal-mint hover:text-brutal-black' },
      ]
    },
    {
      title: 'ML & Data',
      icon: '🤖',
      skills: [
        { name: 'Scikit-learn', icon: '📊', bg: 'hover:bg-brutal-yellow hover:text-brutal-black' },
        { name: 'NumPy', icon: '🔢', bg: 'hover:bg-brutal-blue hover:text-white' },
        { name: 'SciPy', icon: '📐', bg: 'hover:bg-brutal-mint hover:text-brutal-black' },
        { name: 'Feature Engineering', icon: '⚙️', bg: 'hover:bg-brutal-lime hover:text-brutal-black' },
        { name: 'Ensembles', icon: '🌲', bg: 'hover:bg-brutal-purple hover:text-white' },
        { name: 'Probability Calibration', icon: '📈', bg: 'hover:bg-brutal-pink hover:text-white' },
        { name: 'Explainability', icon: '🔍', bg: 'hover:bg-brutal-yellow hover:text-brutal-black' },
      ]
    },
    {
      title: 'Web & Backend',
      icon: '🌐',
      skills: [
        { name: 'React.js', icon: '⚛️', bg: 'hover:bg-brutal-blue hover:text-white' },
        { name: 'Node.js', icon: '🟢', bg: 'hover:bg-brutal-lime hover:text-brutal-black' },
        { name: 'Express.js', icon: '🚂', bg: 'hover:bg-brutal-yellow hover:text-brutal-black' },
        { name: 'Spring Boot', icon: '🍃', bg: 'hover:bg-brutal-mint hover:text-brutal-black' },
        { name: 'Flask', icon: '🧪', bg: 'hover:bg-brutal-purple hover:text-white' },
        { name: 'REST APIs', icon: '🔗', bg: 'hover:bg-brutal-pink hover:text-white' },
        { name: 'Microservices', icon: '🧩', bg: 'hover:bg-brutal-blue hover:text-white' },
      ]
    },
    {
      title: 'Mobile, Networks & Embedded',
      icon: '📡',
      skills: [
        { name: 'Android SDK', icon: '🤖', bg: 'hover:bg-brutal-lime hover:text-brutal-black' },
        { name: 'Jetpack Compose', icon: '🎨', bg: 'hover:bg-brutal-blue hover:text-white' },
        { name: 'DTN Routing', icon: '🕸️', bg: 'hover:bg-brutal-purple hover:text-white' },
        { name: 'BLE', icon: '📶', bg: 'hover:bg-brutal-mint hover:text-brutal-black' },
        { name: 'Wi-Fi Direct', icon: '📲', bg: 'hover:bg-brutal-yellow hover:text-brutal-black' },
        { name: 'LoRa', icon: '📻', bg: 'hover:bg-brutal-pink hover:text-white' },
        { name: 'ESP32', icon: '🔌', bg: 'hover:bg-brutal-blue hover:text-white' },
        { name: 'MQTT', icon: '💬', bg: 'hover:bg-brutal-lime hover:text-brutal-black' },
        { name: 'WebRTC', icon: '🎙️', bg: 'hover:bg-brutal-purple hover:text-white' },
      ]
    },
    {
      title: 'Databases & Tools',
      icon: '🗄️',
      skills: [
        { name: 'MySQL', icon: '🐬', bg: 'hover:bg-brutal-blue hover:text-white' },
        { name: 'MongoDB', icon: '🍃', bg: 'hover:bg-brutal-lime hover:text-brutal-black' },
        { name: 'SQL Server', icon: '🏢', bg: 'hover:bg-brutal-pink hover:text-white' },
        { name: 'Room', icon: '📦', bg: 'hover:bg-brutal-mint hover:text-brutal-black' },
        { name: 'Git', icon: '🐙', bg: 'hover:bg-brutal-yellow hover:text-brutal-black' },
        { name: 'Docker', icon: '🐳', bg: 'hover:bg-brutal-blue hover:text-white' },
        { name: 'Google Cloud', icon: '☁️', bg: 'hover:bg-brutal-pink hover:text-white' },
        { name: 'Firebase', icon: '🔥', bg: 'hover:bg-brutal-yellow hover:text-brutal-black' },
        { name: 'Cloudflare Workers', icon: '⚡', bg: 'hover:bg-brutal-lime hover:text-brutal-black' },
      ]
    },
    {
      title: 'Core CS & Security',
      icon: '🛡️',
      skills: [
        { name: 'Data Structures & Algorithms', icon: '📐', bg: 'hover:bg-brutal-lime hover:text-brutal-black' },
        { name: 'OOP', icon: '🧱', bg: 'hover:bg-brutal-yellow hover:text-brutal-black' },
        { name: 'DBMS', icon: '💾', bg: 'hover:bg-brutal-purple hover:text-white' },
        { name: 'JWT', icon: '🔑', bg: 'hover:bg-brutal-pink hover:text-white' },
        { name: 'OAuth', icon: '🛡️', bg: 'hover:bg-brutal-blue hover:text-white' },
        { name: 'Bcrypt', icon: '🔒', bg: 'hover:bg-brutal-mint hover:text-brutal-black' },
      ]
    }
  ];

  const experiences = [
    {
      title: 'Full Stack Developer Intern',
      company: 'NETEFIE',
      location: 'Remote',
      duration: 'Jun 2025 – Aug 2025',
      type: 'Remote Internship',
      description: 'Built and shipped production features with React.js, Node.js and Express, integrating REST APIs with MySQL and MongoDB.',
      achievements: [
        'Built and shipped production features with React.js, Node.js, and Express',
        'Integrated REST APIs with MySQL and MongoDB databases',
      ],
      technologies: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'MySQL', 'MongoDB']
    },
    {
      title: 'Winter Intern',
      company: 'India Space Labs, ISRO',
      location: 'Remote',
      duration: 'Dec 2024 – Jan 2025',
      type: 'Winter Internship',
      description: 'Completed a certified space technology research program, applying Python data analysis to aerospace datasets.',
      achievements: [
        'Completed a certified space technology research program',
        'Applied Python data analysis to aerospace datasets',
      ],
      technologies: ['Python', 'Data Analysis', 'Aerospace Datasets']
    }
  ];

  const education = [
    {
      degree: 'B.Tech, Computer Science Engineering',
      institution: 'Vellore Institute of Technology (VIT-AP)',
      location: 'Andhra Pradesh, India',
      duration: '2023 – 2027',
      grade: 'CGPA: 9.03 | 2027',
      description: 'Building distributed, machine learning, and full-stack systems. Active in Google Developer Group OnCampus (cloud projects and tech events) and CSI Club Chapter.'
    }
  ];

  const patents = [
    {
      title: 'Swift Medi Link: System and Method for Real-Time Healthcare',
      role: 'Co-Inventor',
      office: 'Govt. of India Patent Office',
      date: 'Published Jan 2026',
      description: 'Designed a drift-aware, TinyML-based continual learning architecture using Elastic Weight Consolidation (EWC) for real-time IoT health monitoring.',
    }
  ];

  const achievements = [
    {
      title: 'Winner, Best Local Impact Award',
      event: 'NASA Space Apps Challenge 2024',
      badge: '🏆 Winner',
      color: 'bg-brutal-lime text-brutal-black'
    },
    {
      title: 'Runner-Up',
      event: 'MathClub Hackathon, VIT-AP',
      badge: '🥈 Runner-Up',
      color: 'bg-brutal-pink text-white'
    },
    {
      title: 'Selected for Round 1',
      event: 'Smart India Hackathon',
      badge: '🎯 SIH Selected',
      color: 'bg-brutal-yellow text-brutal-black'
    },
    {
      title: 'Google Developer Group OnCampus',
      event: 'Cloud projects and tech events',
      badge: '☁️ GDG OnCampus',
      color: 'bg-brutal-blue text-white'
    },
    {
      title: 'Research Paper (Writing)',
      event: 'Chained Exponential Functions with Recursive Functional Exponents',
      badge: '📝 Research',
      color: 'bg-brutal-mint text-brutal-black'
    }
  ];

  const certifications = [
    {
      name: 'Google Cloud Essentials',
      issuer: 'Google Cloud',
      date: 'Certified',
      color: 'bg-brutal-blue text-white',
      url: null
    },
    {
      name: 'Web Development Bootcamp',
      issuer: 'Certified Course',
      date: 'Certified',
      color: 'bg-brutal-lime text-brutal-black',
      url: null
    },
    {
      name: 'MATLAB (Basics, Simulink, Stateflow)',
      issuer: 'MathWorks',
      date: 'Certified',
      color: 'bg-brutal-pink text-white',
      url: null
    },
    {
      name: 'CSI Club Chapter',
      issuer: 'Computer Society of India (CSI)',
      date: 'Certificate',
      color: 'bg-brutal-yellow text-brutal-black',
      url: 'https://drive.google.com/file/d/1lJLk0XN7Gl4EazLhyiJm1gsiIV4bKaif/view'
    },
    {
      name: 'Cloud Computing',
      issuer: 'Certified',
      date: 'Certificate',
      color: 'bg-brutal-mint text-brutal-black',
      url: 'https://drive.google.com/file/d/1lJLk0XN7Gl4EazLhyiJm1gsiIV4bKaif/view'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('about-section');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const accentColors = ['border-l-brutal-lime', 'border-l-brutal-pink', 'border-l-brutal-blue'];
  const accentBgs = ['bg-brutal-lime', 'bg-brutal-pink', 'bg-brutal-blue'];

  return (
    <section id="about-section" className="py-20 bg-cream dark:bg-dark-bg relative overflow-hidden">
      {/* Dot Grid Background */}
      <div className="dot-grid absolute inset-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10" id="about">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 text-brutal-black dark:text-dark-text text-lg font-mono font-bold mb-4 uppercase tracking-widest">
            <div className="w-8 h-1 bg-brutal-black dark:bg-dark-text"></div>
            <span>About & Skills</span>
            <div className="w-8 h-1 bg-brutal-black dark:bg-dark-text"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-grotesk font-black text-brutal-black dark:text-dark-text mb-4">
            Engineering{' '}
            <span className="relative inline-block">
              <span className="relative z-10">& Expertise</span>
              <span className="absolute bottom-1 left-0 w-full h-4 bg-brutal-lime -z-0"></span>
            </span>
          </h2>
          <p className="text-xl text-brutal-black/70 dark:text-dark-text/70 max-w-3xl mx-auto font-grotesk">
            Computer Science undergraduate (CGPA 9.03, class of 2027) building distributed, machine learning, and full-stack systems. Full-stack internship experience &amp; NASA Space Apps 2024 award winner.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12">
          {[
            { id: 'about', label: 'About', icon: <Award size={20} /> },
            { id: 'skills', label: 'Skills', icon: <Code size={20} /> },
            { id: 'experience', label: 'Experience', icon: <Calendar size={20} /> },
            { id: 'education', label: 'Education & Honors', icon: <Award size={20} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-md font-grotesk font-bold text-xs sm:text-sm uppercase tracking-wide transition-all duration-200 border-3 border-brutal-black dark:border-dark-border ${
                activeTab === tab.id
                  ? 'bg-brutal-lime text-brutal-black shadow-brutal dark:shadow-brutal-dark translate-x-0 translate-y-0'
                  : 'bg-white dark:bg-dark-card text-brutal-black dark:text-dark-text hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal dark:hover:shadow-brutal-dark'
              }`}
              aria-pressed={activeTab === tab.id}
              role="tab"
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[500px]" role="tabpanel">
          {/* About Tab */}
          {activeTab === 'about' && (
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              {/* Left Column — About Text Cards */}
              <div className="space-y-6">
                <div className="bg-white dark:bg-dark-card border-3 border-brutal-black dark:border-dark-border rounded-md p-6 shadow-brutal dark:shadow-brutal-dark">
                  <h3 className="text-2xl md:text-3xl font-grotesk font-black text-brutal-black dark:text-dark-text mb-4">
                    Distributed, ML &amp;{' '}
                    <span className="relative inline-block">
                      <span className="relative z-10">Full-Stack Systems</span>
                      <span className="absolute bottom-0 left-0 w-full h-3 bg-brutal-lime -z-0"></span>
                    </span>
                  </h3>
                  <p className="text-brutal-black dark:text-dark-text text-base sm:text-lg leading-relaxed font-grotesk">
                    Computer Science undergraduate (CGPA 9.03, class of 2027) building distributed, machine learning, and full-stack systems across Python, Java, Kotlin, C++, C, JavaScript, and Go.
                  </p>
                </div>

                <div className="bg-white dark:bg-dark-card border-3 border-brutal-black dark:border-dark-border rounded-md p-6 shadow-brutal-sm dark:shadow-brutal-dark-sm">
                  <div className="space-y-4 text-brutal-black dark:text-dark-text text-base leading-relaxed font-grotesk">
                    <p>
                      Designed DiMaxProp, a custom DTN routing algorithm for an off-grid Android mesh messenger over BLE, Wi-Fi Direct, and ESP32 LoRa hubs, and built Kharcha-Suraksha — a fraud detection pipeline reaching 0.9618 PR-AUC on 1.85M transactions.
                    </p>
                    <p>
                      Co-inventor of a published Govt. of India healthcare patent (Jan 2026) using drift-aware TinyML continual learning (EWC). Full-stack internship experience at NETEFIE, ISRO winter research training, and NASA Space Apps 2024 Best Local Impact Award winner.
                    </p>
                  </div>
                </div>

                {/* Personal Info Bento Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-brutal-lime border-3 border-brutal-black rounded-md p-4 shadow-brutal-sm">
                    <div className="text-brutal-black/60 font-mono text-xs uppercase tracking-wide mb-1">Name</div>
                    <div className="text-brutal-black font-grotesk font-bold">Vishwanath Tiwari</div>
                  </div>
                  <div className="bg-brutal-pink border-3 border-brutal-black rounded-md p-4 shadow-brutal-sm">
                    <div className="text-white/80 font-mono text-xs uppercase tracking-wide mb-1">Email</div>
                    <div className="text-white font-grotesk font-bold text-xs sm:text-sm break-all">tiwarivishwanath5395@gmail.com</div>
                  </div>
                  <div className="bg-brutal-blue border-3 border-brutal-black rounded-md p-4 shadow-brutal-sm">
                    <div className="text-white/80 font-mono text-xs uppercase tracking-wide mb-1">Location</div>
                    <div className="text-white font-grotesk font-bold">Kanpur, UP, India</div>
                  </div>
                </div>
              </div>

              {/* Right Column — Code Editor Card */}
              <div className="relative">
                <div className="w-full bg-white border-3 border-brutal-black rounded-md shadow-brutal-lg overflow-hidden">
                  {/* Title bar */}
                  <div className="flex items-center gap-2 px-4 py-3 bg-brutal-black">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="ml-3 text-white/50 font-mono text-xs">engineer_profile.py</span>
                  </div>
                  {/* Code content */}
                  <div className="p-6 bg-brutal-black">
                    <div className="font-mono text-sm space-y-2">
                      <div className="text-brutal-lime">class Engineer:</div>
                      <div className="text-white ml-4">name = <span className="text-brutal-yellow">"Vishwanath Tiwari"</span></div>
                      <div className="text-white ml-4">role = <span className="text-brutal-yellow">"Distributed, ML &amp; Full-Stack Engineer"</span></div>
                      <div className="text-white ml-4">education = <span className="text-brutal-yellow">"VIT-AP (CGPA: 9.03 | 2027)"</span></div>
                      <div className="text-white ml-4">core = [<span className="text-brutal-yellow">"Python"</span>, <span className="text-brutal-yellow">"Java"</span>, <span className="text-brutal-yellow">"Kotlin"</span>, <span className="text-brutal-yellow">"Go"</span>, <span className="text-brutal-yellow">"React"</span>]</div>
                      <div className="text-white ml-4">highlights = [<span className="text-brutal-yellow">"DiMaxProp"</span>, <span className="text-brutal-yellow">"0.9618 PR-AUC"</span>, <span className="text-brutal-yellow">"Patent 2026"</span>]</div>
                      <div className="text-white ml-4">achievements = [<span className="text-brutal-yellow">"NASA Space Apps Winner"</span>, <span className="text-brutal-yellow">"SIH Round 1"</span>]</div>
                      <div className="text-brutal-lime">    def solve_problem(self, challenge):</div>
                      <div className="text-white ml-8">return <span className="text-brutal-yellow">"Scalable &amp; Resilient Solution"</span></div>
                    </div>
                  </div>
                </div>
                {/* Decorative sticker */}
                <div className="absolute -top-3 -right-3 bg-brutal-yellow border-3 border-brutal-black rounded-md px-3 py-1 font-mono text-xs font-bold rotate-6 shadow-brutal-sm">
                  {'</>'} engineer.py
                </div>
              </div>
            </div>
          )}

          {/* Skills Tab (Redesigned Non-Bar Layout) */}
          {activeTab === 'skills' && (
            <div className="space-y-8">
              {skillCategories.map((category, catIdx) => (
                <div
                  key={catIdx}
                  className="bg-white dark:bg-dark-card border-3 border-brutal-black dark:border-dark-border rounded-md p-6 shadow-brutal dark:shadow-brutal-dark"
                >
                  <h3 className="font-grotesk font-black text-xl text-brutal-black dark:text-dark-text mb-6 flex items-center gap-3">
                    <span className="text-3xl">{category.icon}</span>
                    <span>{category.title}</span>
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className={`group flex items-center gap-2 px-4 py-2.5 bg-cream dark:bg-dark-surface border-3 border-brutal-black dark:border-dark-border rounded-md shadow-brutal-sm dark:shadow-brutal-dark-sm transition-all duration-200 cursor-default hover:-translate-y-1 hover:shadow-brutal dark:hover:shadow-brutal-dark ${skill.bg}`}
                      >
                        <span className="text-xl transform group-hover:scale-125 transition-transform duration-200">{skill.icon}</span>
                        <span className="font-grotesk font-bold text-sm sm:text-base text-brutal-black dark:text-dark-text transition-colors duration-200">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Experience Tab */}
          {activeTab === 'experience' && (
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`bg-white dark:bg-dark-card border-3 border-brutal-black dark:border-dark-border rounded-md p-4 sm:p-8 shadow-brutal dark:shadow-brutal-dark border-l-[8px] ${accentColors[index % accentColors.length]} hover:-translate-y-1 hover:shadow-brutal-lg transition-all duration-200`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl font-grotesk font-black text-brutal-black dark:text-dark-text mb-2">{exp.title}</h3>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-grotesk font-bold text-lg text-brutal-black dark:text-dark-text">{exp.company}</span>
                        <span className={`${accentBgs[index % accentBgs.length]} border-3 border-brutal-black rounded-md px-3 py-0.5 font-mono text-xs font-bold rotate-[-2deg] inline-block shadow-brutal-sm text-brutal-black`}>
                          {exp.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-brutal-black/60 dark:text-dark-text/60 font-mono text-sm">
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          <span>{exp.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={16} />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-brutal-black/80 dark:text-dark-text/80 mb-6 font-grotesk text-lg">{exp.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-grotesk font-bold text-brutal-black dark:text-dark-text mb-3">Key Highlights:</h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2 text-brutal-black/80 dark:text-dark-text/80 font-grotesk">
                          <div className="w-2.5 h-2.5 bg-brutal-lime border border-brutal-black rounded-sm mt-1.5 flex-shrink-0"></div>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="chip-brutal"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Education & Honors Tab */}
          {activeTab === 'education' && (
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-dark-card border-3 border-brutal-black dark:border-dark-border rounded-md p-8 shadow-brutal dark:shadow-brutal-dark hover:-translate-y-1 hover:shadow-brutal-lg transition-all duration-200"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-grotesk font-black text-brutal-black dark:text-dark-text mb-2">{edu.degree}</h3>
                      <div className="flex items-center gap-2 font-grotesk font-bold text-lg text-brutal-black dark:text-dark-text mb-2">
                        <span>{edu.institution}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-brutal-black/60 dark:text-dark-text/60 font-mono text-sm mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          <span>{edu.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={16} />
                          <span>{edu.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Award size={16} />
                          <span className="font-bold text-brutal-black dark:text-dark-text">{edu.grade}</span>
                        </div>
                      </div>
                      <p className="text-brutal-black/80 dark:text-dark-text/80 font-grotesk">{edu.description}</p>
                    </div>
                    {/* Decorative sticker for grade */}
                    <div className="bg-brutal-lime text-brutal-black border-3 border-brutal-black rounded-md px-4 py-2 font-mono text-sm font-bold rotate-3 shadow-brutal-sm hidden sm:block">
                      🎓 {edu.grade}
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Patents Section */}
              <div className="bg-white dark:bg-dark-card border-3 border-brutal-black dark:border-dark-border rounded-md p-8 shadow-brutal dark:shadow-brutal-dark">
                <h3 className="text-2xl font-grotesk font-black text-brutal-black dark:text-dark-text mb-6 flex items-center gap-2">
                  <span className="text-2xl">📜</span> Patents
                </h3>
                <div className="space-y-4">
                  {patents.map((patent, index) => (
                    <div
                      key={index}
                      className="bg-cream dark:bg-dark-surface border-3 border-brutal-black dark:border-dark-border rounded-md p-6 shadow-brutal-sm hover:-translate-y-1 hover:shadow-brutal transition-all duration-200"
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="inline-block px-3 py-1 font-mono text-xs font-bold border-2 border-brutal-black rounded-md bg-brutal-purple text-white">
                          {patent.role}
                        </span>
                        <span className="inline-block px-3 py-1 font-mono text-xs font-bold border-2 border-brutal-black rounded-md bg-brutal-lime text-brutal-black">
                          {patent.date}
                        </span>
                      </div>
                      <h4 className="font-grotesk font-black text-brutal-black dark:text-dark-text text-lg mb-1">
                        “{patent.title}”
                      </h4>
                      <p className="text-brutal-black/70 dark:text-dark-text/70 font-mono text-xs mb-3">
                        {patent.office}
                      </p>
                      <p className="text-brutal-black/80 dark:text-dark-text/80 font-grotesk text-sm leading-relaxed">
                        {patent.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements & Hackathons Section */}
              <div className="bg-white dark:bg-dark-card border-3 border-brutal-black dark:border-dark-border rounded-md p-8 shadow-brutal dark:shadow-brutal-dark">
                <h3 className="text-2xl font-grotesk font-black text-brutal-black dark:text-dark-text mb-6 flex items-center gap-2">
                  <span className="text-2xl">🥇</span> Achievements &amp; Research
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {achievements.map((item, index) => (
                    <div
                      key={index}
                      className="bg-cream dark:bg-dark-surface border-3 border-brutal-black dark:border-dark-border rounded-md p-5 shadow-brutal-sm hover:-translate-y-1 hover:shadow-brutal transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        <span className={`inline-block px-3 py-1 font-mono text-xs font-bold border-2 border-brutal-black rounded-md mb-2 ${item.color}`}>
                          {item.badge}
                        </span>
                        <h4 className="font-grotesk font-bold text-brutal-black dark:text-dark-text text-base mb-1">{item.title}</h4>
                        <p className="text-brutal-black/70 dark:text-dark-text/70 font-mono text-xs">{item.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications Section */}
              <div className="bg-white dark:bg-dark-card border-3 border-brutal-black dark:border-dark-border rounded-md p-8 shadow-brutal dark:shadow-brutal-dark">
                <h3 className="text-2xl font-grotesk font-black text-brutal-black dark:text-dark-text mb-6 flex items-center gap-2">
                  <span className="text-2xl">🏆</span> Certifications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {certifications.map((cert, index) => (
                    <div
                      key={index}
                      className="bg-cream dark:bg-dark-surface border-3 border-brutal-black dark:border-dark-border rounded-md p-5 shadow-brutal-sm hover:-translate-y-1 hover:shadow-brutal transition-all duration-200"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Award size={18} className="text-brutal-pink flex-shrink-0" />
                        <h4 className="font-grotesk font-bold text-brutal-black dark:text-dark-text text-sm">{cert.name}</h4>
                      </div>
                      <p className="text-brutal-black/70 dark:text-dark-text/70 font-mono text-xs mb-2">{cert.issuer}</p>
                      {cert.url ? (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-mono font-bold border-2 border-brutal-black rounded-md hover:-translate-y-0.5 transition-transform duration-200 ${cert.color}`}
                        >
                          <span>{cert.date}</span>
                          <ExternalLink size={12} />
                        </a>
                      ) : (
                        <span className={`inline-block px-2.5 py-0.5 text-xs font-mono font-bold border-2 border-brutal-black rounded-md ${cert.color}`}>
                          {cert.date}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;
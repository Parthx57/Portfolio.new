import React, { useState, useEffect } from 'react';
import { Mail, Github, Linkedin, Moon, Sun, ExternalLink, Code, Database, Cloud, Award, Briefcase, GraduationCap } from 'lucide-react';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState({});
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  useEffect(() => {
    const observers = {};
    const sections = ['home', 'about', 'skills', 'projects', 'contact'];
    
    sections.forEach(section => {
      const element = document.getElementById(section);
      if (element) {
        observers[section] = new IntersectionObserver(
          ([entry]) => {
            setIsVisible(prev => ({ ...prev, [section]: entry.isIntersecting }));
            if (entry.isIntersecting) setActiveSection(section);
          },
          { threshold: 0.3 }
        );
        observers[section].observe(element);
      }
    });

    return () => {
      Object.values(observers).forEach(observer => observer.disconnect());
    };
  }, []);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      setFormStatus('Message sent successfully!');
      setTimeout(() => {
        setFormStatus('');
        setFormData({ name: '', email: '', message: '' });
      }, 3000);
    }
  };

  const skills = [
    { name: 'Python', icon: <Code className="w-6 h-6" />, level: 90 },
    { name: 'React.js', icon: <Code className="w-6 h-6" />, level: 85 },
    { name: 'Machine Learning', icon: <Database className="w-6 h-6" />, level: 80 },
    { name: 'Flask', icon: <Code className="w-6 h-6" />, level: 85 },
    { name: 'MySQL', icon: <Database className="w-6 h-6" />, level: 75 },
    { name: 'AWS', icon: <Cloud className="w-6 h-6" />, level: 70 },
  ];

  const projects = [
    {
      title: 'Fake News Detection System',
      description: 'ML-powered web application using NLP and TF-IDF vectorization to classify news articles as real or fake.',
      tech: ['Python', 'Flask', 'NLP', 'Machine Learning'],
      highlights: ['Logistic Regression & Random Forest', 'TF-IDF Vectorization', 'Flask Web UI']
    },
    {
      title: 'Movie Recommendation System',
      description: 'Content-based recommender system using similarity metrics on movie metadata for personalized suggestions.',
      tech: ['Python', 'Scikit-Learn', 'ML'],
      highlights: ['Cosine Similarity', 'TF-IDF Approach', 'Content-Based Filtering']
    },
    {
      title: 'Currency Converter System',
      description: 'Software Engineering project following complete SDLC with comprehensive documentation and testing.',
      tech: ['Python', 'HTML', 'CSS', 'SDLC'],
      highlights: ['SRS Documentation', 'UML Diagrams', 'Unit Testing']
    }
  ];

  const achievements = [
    'Google Cloud - Introduction to Generative AI (Coursera)',
    'IBM - Data Analysis with Python (Coursera)',
    'JF Japanese e-learning Hiragana Certificate'
  ];

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Navigation */}
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${darkMode ? 'bg-gray-800/95' : 'bg-white/95'} backdrop-blur-sm shadow-lg`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              PD
            </span>
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Skills', 'Projects', 'Contact'].map(item => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`transition-colors duration-300 ${
                    activeSection === item.toLowerCase()
                      ? 'text-blue-500 font-semibold'
                      : darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  {item}
                </a>
              ))}
            </div>
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-full transition-all duration-300 ${
                darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
        <div className={`text-center transition-all duration-1000 transform ${isVisible.home ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-6">
            <div className={`w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1 transition-transform duration-500 ${isVisible.home ? 'scale-100' : 'scale-0'}`}>
              <div className={`w-full h-full rounded-full flex items-center justify-center text-4xl font-bold ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
                PD
              </div>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            Hi, I'm <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Parth Deshpande</span>
          </h1>
          <p className="text-xl sm:text-2xl mb-6 text-gray-600 dark:text-gray-400">
            Computer Science & IoT Engineering Student
          </p>
          <p className="text-lg max-w-2xl mx-auto mb-8 text-gray-700 dark:text-gray-300">
            Building intelligent solutions with ML, AI, and full-stack development
          </p>
          <div className="flex justify-center space-x-4 mb-8">
            <a href="mailto:deshpande.parth05@gmail.com" className="p-3 bg-blue-500 rounded-full hover:bg-blue-600 transition-all duration-300 hover:scale-110">
              <Mail className="w-6 h-6 text-white" />
            </a>
            <a href="https://github.com/Parthx57" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-all duration-300 hover:scale-110">
              <Github className="w-6 h-6 text-white" />
            </a>
            <a href="https://www.linkedin.com/in/parthdeshpande-b06063257/" target="_blank" rel="noopener noreferrer" className="p-3 bg-blue-700 rounded-full hover:bg-blue-800 transition-all duration-300 hover:scale-110">
              <Linkedin className="w-6 h-6 text-white" />
            </a>
          </div>
          <a href="#contact" className="inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
            Get In Touch
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`min-h-screen flex items-center py-20 px-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <div className={`transition-all duration-1000 transform ${isVisible.about ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">About Me</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className={`text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Motivated Computer Science & IoT engineering student with strong foundations in programming, data analysis, and AI/ML. 
                  I'm passionate about building real-world applications that solve meaningful problems.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <GraduationCap className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold">Education</h3>
                      <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>B.Tech in CSE (IoT) - CGPA 7.5/10</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>Yeshwantrao Chavan College of Engineering (Expected 2026)</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Briefcase className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold">Focus Areas</h3>
                      <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Machine Learning, NLP, Full-Stack Development, Cloud Technologies</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <Award className="w-6 h-6 mr-2 text-blue-500" />
                  Achievements
                </h3>
                <ul className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <li
                      key={index}
                      className={`p-3 rounded-lg transition-all duration-300 ${
                        darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
                      }`}
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Technical Skills</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className={`p-6 rounded-xl transition-all duration-500 transform hover:scale-105 ${
                  darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'
                } shadow-lg ${isVisible.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center mb-4">
                  <div className="p-2 bg-blue-500 rounded-lg mr-3">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{skill.name}</h3>
                </div>
                <div className={`w-full rounded-full h-2 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-1000"
                    style={{ width: isVisible.skills ? `${skill.level}%` : '0%' }}
                  />
                </div>
                <p className="text-right mt-2 text-sm text-gray-500">{skill.level}%</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`min-h-screen flex items-center py-20 px-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className={`rounded-xl overflow-hidden transition-all duration-500 transform hover:scale-105 hover:shadow-2xl ${
                  darkMode ? 'bg-gray-700' : 'bg-gray-50'
                } ${isVisible.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="h-2 bg-gradient-to-r from-blue-500 to-purple-600" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map(tech => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm bg-blue-500/20 text-blue-500 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className={`text-sm flex items-start ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <ExternalLink className="w-4 h-4 mr-2 mt-0.5 text-blue-500 flex-shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Get In Touch</h2>
          <div className={`rounded-xl p-8 shadow-2xl transition-all duration-1000 transform ${
            darkMode ? 'bg-gray-800' : 'bg-white'
          } ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="space-y-6">
              <div>
                <label className="block mb-2 font-semibold">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className={`w-full px-4 py-3 rounded-lg transition-all duration-300 focus:ring-2 focus:ring-blue-500 outline-none ${
                    darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'
                  }`}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block mb-2 font-semibold">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className={`w-full px-4 py-3 rounded-lg transition-all duration-300 focus:ring-2 focus:ring-blue-500 outline-none ${
                    darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'
                  }`}
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label className="block mb-2 font-semibold">Message</label>
                <textarea
                  rows="5"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className={`w-full px-4 py-3 rounded-lg transition-all duration-300 focus:ring-2 focus:ring-blue-500 outline-none resize-none ${
                    darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'
                  }`}
                  placeholder="Your message..."
                />
              </div>
              <button
                onClick={handleSubmit}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                Send Message
              </button>
              {formStatus && (
                <p className="text-center text-green-500 font-semibold animate-pulse">
                  {formStatus}
                </p>
              )}
            </div>
            <div className="mt-8 pt-8 border-t border-gray-300 dark:border-gray-600">
              <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
                <a href="mailto:deshpande.parth05@gmail.com" className="flex items-center text-blue-500 hover:text-blue-600 transition-colors">
                  <Mail className="w-5 h-5 mr-2" />
                  deshpande.parth05@gmail.com
                </a>
                <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  📍 Nagpur, Maharashtra
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 text-center ${darkMode ? 'bg-gray-800 border-t border-gray-700' : 'bg-white border-t border-gray-200'}`}>
        <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
          © 2026 Parth Deshpande. Built with React & Tailwind CSS
        </p>
      </footer>
    </div>
  );
};

export default Portfolio;
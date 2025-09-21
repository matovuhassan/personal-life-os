'use client';

import { useState, useEffect } from 'react';

// Stars background component
function Stars() {
  const [stars, setStars] = useState<Array<{ id: number; left: number; top: number; size: number; delay: number }>>([]);

  useEffect(() => {
    const starArray = [];
    for (let i = 0; i < 100; i++) {
      starArray.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 3,
      });
    }
    setStars(starArray);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute bg-white rounded-full animate-pulse"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

// Time widget component
function TimeWidget() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  };

  return (
    <div className="text-center text-xl text-gray-400">
      {time.toLocaleDateString('en-US', options)}
    </div>
  );
}

// Folder component
interface FolderProps {
  icon: string;
  name: string;
  onClick: () => void;
}

function Folder({ icon, name, onClick }: FolderProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center cursor-pointer
                 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-lg
                 hover:shadow-cyan-500/30 h-32 flex flex-col justify-center backdrop-blur-sm"
    >
      <div className="text-3xl mb-3">{icon}</div>
      <div className="text-sm font-medium">{name}</div>
    </div>
  );
}

// Modal component
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-3xl w-4/5 max-w-2xl
                      border border-white/10 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-cyan-400 text-2xl
                     font-bold transition-colors"
        >
          ×
        </button>
        <h2 className="text-2xl font-bold mb-6 text-white">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {children}
        </div>
      </div>
    </div>
  );
}

// Link card component
interface LinkCardProps {
  href: string;
  title: string;
  description: string;
}

function LinkCard({ href, title, description }: LinkCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-white/5 p-4 rounded-xl border border-white/10
                 hover:bg-cyan-500/10 hover:-translate-y-1 transition-all duration-300
                 block text-white no-underline"
    >
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </a>
  );
}

// Main dashboard component
export default function PersonalLifeOS() {
  const [openModal, setOpenModal] = useState<string | null>(null);
  const [stats, setStats] = useState({
    tasks: { completed: 0, total: 5 },
    focusTime: { hours: 2, minutes: 30 },
    emails: 12
  });

  // Update stats periodically
  useEffect(() => {
    const updateStats = () => {
      setStats({
        tasks: {
          completed: Math.floor(Math.random() * 6),
          total: 5 + Math.floor(Math.random() * 3)
        },
        focusTime: {
          hours: Math.floor(Math.random() * 8) + 1,
          minutes: Math.floor(Math.random() * 60)
        },
        emails: Math.floor(Math.random() * 50)
      });
    };

    updateStats();
    const interval = setInterval(updateStats, 300000); // Every 5 minutes

    return () => clearInterval(interval);
  }, []);

  const folders = [
    { icon: '💼', name: 'Work', id: 'work' },
    { icon: '🚀', name: 'Projects', id: 'projects' },
    { icon: '📚', name: 'Learning', id: 'learning' },
    { icon: '🎮', name: 'Entertainment', id: 'entertainment' },
    { icon: '🏃‍♂️', name: 'Health', id: 'health' },
    { icon: '💰', name: 'Finance', id: 'finance' },
    { icon: '👥', name: 'Social', id: 'social' },
    { icon: '🛠️', name: 'Tools', id: 'tools' }
  ];

  const modalContent: Record<string, { title: string; links: LinkCardProps[] }> = {
    work: {
      title: '💼 Work Folder',
      links: [
        { href: 'https://gmail.com', title: '📧 Gmail', description: 'Check work emails' },
        { href: 'https://calendar.google.com', title: '📅 Calendar', description: 'View schedule' },
        { href: 'https://drive.google.com', title: '📁 Google Drive', description: 'Access documents' },
        { href: 'https://slack.com', title: '💬 Slack', description: 'Team communication' }
      ]
    },
    projects: {
      title: '🚀 Projects Folder',
      links: [
        { href: 'https://github.com', title: '🐙 GitHub', description: 'Code repositories' },
        { href: 'https://notion.so', title: '📝 Notion', description: 'Project management' },
        { href: 'https://figma.com', title: '🎨 Figma', description: 'Design workspace' },
        { href: 'https://vercel.com', title: '⚡ Vercel', description: 'Deploy projects' }
      ]
    },
    learning: {
      title: '📚 Learning Folder',
      links: [
        { href: 'https://coursera.org', title: '🎓 Coursera', description: 'Online courses' },
        { href: 'https://youtube.com', title: '📺 YouTube', description: 'Video tutorials' },
        { href: 'https://medium.com', title: '📖 Medium', description: 'Articles & blogs' },
        { href: 'https://stackoverflow.com', title: '❓ Stack Overflow', description: 'Programming help' }
      ]
    },
    entertainment: {
      title: '🎮 Entertainment Folder',
      links: [
        { href: 'https://netflix.com', title: '🎬 Netflix', description: 'Movies & shows' },
        { href: 'https://spotify.com', title: '🎵 Spotify', description: 'Music streaming' },
        { href: 'https://twitch.tv', title: '📺 Twitch', description: 'Live streams' },
        { href: 'https://reddit.com', title: '📱 Reddit', description: 'Social news' }
      ]
    },
    health: {
      title: '🏃‍♂️ Health Folder',
      links: [
        { href: '#', title: '💪 Workout Tracker', description: 'Log exercises' },
        { href: '#', title: '🥗 Nutrition Log', description: 'Track meals' },
        { href: '#', title: '😴 Sleep Monitor', description: 'Sleep patterns' },
        { href: '#', title: '🧘 Meditation', description: 'Mindfulness practice' }
      ]
    },
    finance: {
      title: '💰 Finance Folder',
      links: [
        { href: '#', title: '🏦 Banking', description: 'Account overview' },
        { href: '#', title: '📊 Budget Tracker', description: 'Expense monitoring' },
        { href: '#', title: '📈 Investments', description: 'Portfolio management' },
        { href: '#', title: '🧾 Bills Manager', description: 'Payment tracking' }
      ]
    },
    social: {
      title: '👥 Social Folder',
      links: [
        { href: 'https://twitter.com', title: '🐦 Twitter', description: 'Social updates' },
        { href: 'https://linkedin.com', title: '💼 LinkedIn', description: 'Professional network' },
        { href: 'https://discord.com', title: '💬 Discord', description: 'Chat communities' },
        { href: 'https://instagram.com', title: '📷 Instagram', description: 'Photo sharing' }
      ]
    },
    tools: {
      title: '🛠️ Tools Folder',
      links: [
        { href: 'https://translate.google.com', title: '🌐 Translator', description: 'Language translation' },
        { href: 'https://calculator.net', title: '🧮 Calculator', description: 'Advanced calculations' },
        { href: 'https://canva.com', title: '🎨 Canva', description: 'Design tool' },
        { href: 'https://temp-mail.org', title: '📧 Temp Email', description: 'Temporary emails' }
      ]
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-blue-900 text-white overflow-x-hidden">
      <Stars />
      
      {/* Header */}
      <header className="relative z-10 p-5 bg-black/30 backdrop-blur-xl border-b border-white/10">
        <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-cyan-400 via-purple-500 to-yellow-400 
                       bg-clip-text text-transparent animate-pulse">
          Personal Life OS
        </h1>
        <TimeWidget />
      </header>

      {/* Main Container */}
      <div className="relative z-10 p-10 grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-10 min-h-[calc(100vh-140px)]">
        
        {/* Desktop Area */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 content-start">
          {folders.map((folder) => (
            <Folder
              key={folder.id}
              icon={folder.icon}
              name={folder.name}
              onClick={() => setOpenModal(folder.id)}
            />
          ))}
        </div>

        {/* Sidebar */}
        <div className="bg-black/20 rounded-3xl p-8 backdrop-blur-xl border border-white/10 h-fit">
          
          {/* AI Assistant */}
          <div className="mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full 
                            mx-auto mb-4 flex items-center justify-center text-3xl animate-pulse">
              🤖
            </div>
            <div className="text-xl font-bold text-center mb-2 bg-gradient-to-r from-cyan-400 to-purple-500 
                            bg-clip-text text-transparent">
              ARIA
            </div>
            <div className="text-center text-gray-400 text-sm mb-5">Your Personal Assistant</div>
            <input
              type="text"
              className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white 
                         placeholder-white/50 focus:outline-none focus:border-cyan-400"
              placeholder="Ask ARIA anything..."
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  const target = e.target as HTMLInputElement;
                  if (target.value.trim()) {
                    alert(`ARIA: I'll help you search for "${target.value}". This would typically integrate with your preferred search engine or internal knowledge base.`);
                    target.value = '';
                  }
                }
              }}
            />
          </div>

          {/* Weather Widget */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4 text-cyan-400">Weather</h3>
            <div className="bg-white/5 p-4 rounded-xl text-center border border-white/10">
              ☀️ 24°C Sunny
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4 text-cyan-400">Today&apos;s Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                <span>Tasks Completed</span>
                <span>{stats.tasks.completed}/{stats.tasks.total}</span>
              </div>
              <div className="flex justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                <span>Focus Time</span>
                <span>{stats.focusTime.hours}h {stats.focusTime.minutes}m</span>
              </div>
              <div className="flex justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                <span>Emails Read</span>
                <span>{stats.emails}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-cyan-400">Quick Access</h3>
            <div className="space-y-2">
              {[
                { icon: '📝', label: 'Daily Journal', href: '#' },
                { icon: '✅', label: 'Task Manager', href: '/tasks' },
                { icon: '📊', label: 'Analytics', href: '#' },
                { icon: '🔒', label: 'Password Vault', href: '#' },
                { icon: '☁️', label: 'Cloud Storage', href: '#' }
              ].map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="flex items-center p-3 bg-white/5 rounded-lg border border-white/10
                             hover:bg-cyan-500/20 hover:translate-x-1 transition-all duration-300
                             text-white no-underline"
                >
                  <span className="mr-3">{link.icon}</span>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {Object.entries(modalContent).map(([id, content]) => (
        <Modal
          key={id}
          isOpen={openModal === id}
          onClose={() => setOpenModal(null)}
          title={content.title}
        >
          {content.links.map((link, index) => (
            <LinkCard key={index} {...link} />
          ))}
        </Modal>
      ))}
    </div>
  );
}
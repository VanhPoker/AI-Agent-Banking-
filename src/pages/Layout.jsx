
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Home, 
  CreditCard, 
  PiggyBank, 
  BarChart3, 
  MessageCircle,
  User,
  Bell,
  Settings
} from "lucide-react";

const navigationItems = [
  {
    title: "Trang chủ",
    url: createPageUrl("Dashboard"),
    icon: Home,
  },
  {
    title: "Thẻ",
    url: createPageUrl("Cards"),
    icon: CreditCard,
  },
  {
    title: "Tiết kiệm",
    url: createPageUrl("Savings"),
    icon: PiggyBank,
  },
  {
    title: "Phân tích",
    url: createPageUrl("Analytics"),
    icon: BarChart3,
  },
  {
    title: "Trợ lý",
    url: createPageUrl("AIChat"),
    icon: MessageCircle,
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <style>{`
        :root {
          --primary-gold: #FFD700;
          --primary-gold-light: #FFF3CD;
          --primary-gold-dark: #E6C200;
          --accent-blue: #DFF6FF;
          --accent-blue-dark: #CCE7F6;
          --text-primary: #1a1a1a;
          --text-secondary: #666666;
          --surface: #FFFFFF;
          --surface-secondary: #F8F9FA;
        }
        
        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        .glass-effect {
          backdrop-filter: blur(20px);
          background: rgba(255, 255, 255, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .gold-gradient {
          background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
        }
        
        .blue-gradient {
          background: linear-gradient(135deg, #DFF6FF 0%, #CCE7F6 100%);
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .shadow-luxury {
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1), 0 8px 16px rgba(0, 0, 0, 0.06);
        }
      `}</style>

      {/* Header */}
      <header className="glass-effect sticky top-0 z-50 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Link to={createPageUrl("Dashboard")} className="flex items-center gap-3">
                <div className="w-10 h-10 gold-gradient rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">PV</span>
                </div>
                <div>
                <h1 className="text-xl font-bold text-gray-900">PVCombank</h1>
                <p className="text-xs text-gray-500">Digital Banking</p>
                </div>
            </Link>
          </div>
          
          <div className="flex items-center gap-3">
            <Link to={createPageUrl("Notifications")} className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
            </Link>
            <Link to={createPageUrl("Settings")} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Settings className="w-5 h-5 text-gray-600" />
            </Link>
            <Link to={createPageUrl("Profile")} className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass-effect border-t border-gray-200">
        <div className="flex items-center justify-around px-4 py-2 max-w-md mx-auto">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.url;
            return (
              <Link
                key={item.title}
                to={item.url}
                className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? 'gold-gradient text-white shadow-lg transform scale-105' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <item.icon className={`w-5 h-5 mb-1 ${isActive ? 'text-white' : ''}`} />
                <span className={`text-xs font-medium ${isActive ? 'text-white' : ''}`}>
                  {item.title}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

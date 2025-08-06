
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Home, MessageCircle, CreditCard, BarChart3, Settings, Bot } from "lucide-react";

const navigationItems = [
  {
    title: "Trang chủ",
    url: createPageUrl("Dashboard"),
    icon: Home,
  },
  {
    title: "AI Assistant", 
    url: createPageUrl("AIChat"),
    icon: Bot,
  },
  {
    title: "Thẻ",
    url: createPageUrl("Cards"),
    icon: CreditCard,
  },
  {
    title: "Báo cáo",
    url: createPageUrl("Reports"),
    icon: BarChart3,
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-yellow-50/20">
      <style>{`
        :root {
          --primary-gold: #FFD700;
          --primary-gold-light: #FFF8DC;
          --primary-gold-dark: #DAA520;
          --accent-blue: #DFF6FF;
          --accent-blue-dark: #87CEEB;
          --neutral-gray: #F5F5F5;
          --text-dark: #2C3E50;
          --text-light: #7F8C8D;
        }
        
        .glass-effect {
          backdrop-filter: blur(20px);
          background: rgba(255, 255, 255, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .gold-gradient {
          background: linear-gradient(135deg, var(--primary-gold) 0%, var(--primary-gold-dark) 100%);
        }
        
        .smooth-shadow {
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
        }
      `}</style>
      
      <main className="flex-1 pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 glass-effect border-t border-white/20 px-4 py-2 z-50">
        <div className="flex justify-around items-center max-w-md mx-auto">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.url;
            return (
              <Link
                key={item.title}
                to={item.url}
                className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? 'gold-gradient text-white shadow-lg transform scale-105' 
                    : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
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
      </div>
    </div>
  );
}

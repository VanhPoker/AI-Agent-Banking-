import React, { useState, useRef, useEffect } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Bot,
  Send,
  ArrowLeft,
  Mic,
  MicOff,
  Phone,
  PhoneCall
} from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

// Import all response cards
import BalanceCard from '../components/ai/response_cards/BalanceCard';
import ExpenseCard from '../components/ai/response_cards/ExpenseCard';
import SavingsGoalCard from '../components/ai/response_cards/SavingsGoalCard';
import ConfirmationCard from '../components/ai/response_cards/ConfirmationCard.jsx';
import DisambiguationCard from '../components/ai/response_cards/DisambiguationCard';
import SuggestionCard from '../components/ai/response_cards/SuggestionCard';
import CreditScoreCard from '../components/ai/response_cards/CreditScoreCard';
import TransactionSuccessCard from '../components/ai/response_cards/TransactionSuccessCard';
import TransferFormCard from '../components/ai/response_cards/TransferFormCard';
import InvestmentCard from '../components/ai/response_cards/InvestmentCard';
import InvestmentPortfolioCard from '../components/ai/response_cards/InvestmentPortfolioCard';
import BillSetupCard from '../components/ai/response_cards/BillSetupCard';
import LoanComparisonCard from '../components/ai/response_cards/LoanComparisonCard';
import SecurityAlertCard from '../components/ai/response_cards/SecurityAlertCard';
import TrendAnalysisCard from '../components/ai/response_cards/TrendAnalysisCard';
import InterestRateCard from '../components/ai/response_cards/InterestRateCard';
import BudgetSetupCard from '../components/ai/response_cards/BudgetSetupCard';
import ReminderCard from '../components/ai/response_cards/ReminderCard';
import SearchResultCard from '../components/ai/response_cards/SearchResultCard';
import ReportCard from '../components/ai/response_cards/ReportCard';
import PromotionCard from '../components/ai/response_cards/PromotionCard';
import HelpCard from '../components/ai/response_cards/HelpCard';
import TransactionDetailCard from '../components/ai/response_cards/TransactionDetailCard';
import BudgetSuccessCard from '../components/ai/response_cards/BudgetSuccessCard';
import SavingsSuccessCard from '../components/ai/response_cards/SavingsSuccessCard';
import CreditTipsCard from '../components/ai/response_cards/CreditTipsCard';
import BillSuccessCard from '../components/ai/response_cards/BillSuccessCard';
import BankComparisonCard from '../components/ai/response_cards/BankComparisonCard';
import InvestmentOptionsCard from '../components/ai/response_cards/InvestmentOptionsCard';
import InvestmentConfirmCard from '../components/ai/response_cards/InvestmentConfirmCard';

const ResponseComponents = {
  BalanceCard, ExpenseCard, SavingsGoalCard, ConfirmationCard, DisambiguationCard,
  SuggestionCard, CreditScoreCard, TransactionSuccessCard, TransferFormCard,
  InvestmentCard, InvestmentPortfolioCard, BillSetupCard, LoanComparisonCard,
  SecurityAlertCard, TrendAnalysisCard, InterestRateCard, BudgetSetupCard,
  ReminderCard, SearchResultCard, ReportCard, PromotionCard, HelpCard,
  TransactionDetailCard, BudgetSuccessCard, SavingsSuccessCard, CreditTipsCard,
  BillSuccessCard, BankComparisonCard, InvestmentOptionsCard, InvestmentConfirmCard
};

// Keep existing demoScenarios and proactiveScenarios arrays
const demoScenarios = [
  { id: 1, triggers: ["chuyển 1,000,000 vnd cho nguyễn văn a", "chuyển 1 triệu cho nguyễn văn a", "chuyển 1m cho nguyễn văn a"], responseComponent: 'ConfirmationCard',
    responseData: { title: "Xác nhận chuyển tiền", details: [
      { label: "Người nhận", value: "Nguyễn Văn A" },
      { label: "Số tài khoản", value: "123456789" },
      { label: "Số tiền", value: 1000000 }
    ], confirmText: "Xác nhận", cancelText: "Hủy" }
  },
  { id: 2, triggers: ["tôi muốn chuyển tiền", "chuyển tiền"], responseComponent: 'TransferFormCard', responseData: {} },
  { id: 3, triggers: ["chuyển 500,000 vnd cho anh tuấn", "chuyển 500k cho tuấn"], responseComponent: 'DisambiguationCard',
    responseData: { title: "Tôi tìm thấy hai người tên 'Tuấn':", options: [
      { name: "Nguyễn Anh Tuấn", accountNumber: "0987654321" },
      { name: "Lê Văn Tuấn", accountNumber: "0123456789" }
    ]}
  },
  { id: 4, triggers: ["số dư tài khoản của tôi là bao nhiêu", "kiểm tra số dư", "xem số dư", "số dư của tôi?"], responseComponent: 'BalanceCard', responseData: {} },
  { id: 5, triggers: ["cho tôi biết về chi tiêu tháng này", "chi tiêu tháng này", "phân tích chi tiêu"], responseComponent: 'ExpenseCard', responseData: {} },
  { id: 6, triggers: ["tôi muốn tiết kiệm để đi du lịch", "tiết kiệm du lịch", "lập kế hoạch tiết kiệm", "tiết kiệm đi du lịch"], responseComponent: 'SavingsGoalCard', responseData: {} },
  { id: 8, triggers: ["tôi muốn đầu tư", "gợi ý đầu tư", "đầu tư gì"], responseComponent: 'InvestmentCard', responseData: {} },
  { id: 9, triggers: ["điểm tín dụng của tôi là bao nhiêu", "kiểm tra điểm tín dụng", "xem điểm tín dụng"], responseComponent: 'CreditScoreCard',
    responseData: { score: 720, level: "Tốt" }
  },
  { id: 10, triggers: ["thiết lập thanh toán hóa đơn tự động", "thanh toán hóa đơn tự động", "tự động thanh toán"], responseComponent: 'BillSetupCard', responseData: {} },
  { id: 11, triggers: ["tôi cần vay tiền", "so sánh khoản vay", "vay tiền"], responseComponent: 'LoanComparisonCard', responseData: {} },
  { id: 13, triggers: ["xu hướng chi tiêu", "phân tích xu hướng", "chi tiêu 3 tháng qua"], responseComponent: 'TrendAnalysisCard', responseData: {} },
  { id: 14, triggers: ["lãi suất tiết kiệm hiện tại", "lãi suất tiết kiệm", "lãi suất"], responseComponent: 'InterestRateCard', responseData: {} },
  { id: 15, triggers: ["tôi không biết cách sử dụng", "trợ giúp", "hướng dẫn"], responseComponent: 'HelpCard', responseData: {} },
  { id: 17, triggers: ["gửi cho tôi báo cáo tài chính", "báo cáo tài chính", "báo cáo tháng"], responseComponent: 'ReportCard', responseData: {} },
  { id: 18, triggers: ["đặt ngân sách cho mua sắm", "ngân sách mua sắm", "đặt ngân sách"], responseComponent: 'BudgetSetupCard', responseData: {} },
  { id: 19, triggers: ["nhắc tôi thanh toán hóa đơn điện", "nhắc nhở thanh toán", "đặt nhắc nhở", "nhắc tôi thanh toán điện"], responseComponent: 'ReminderCard', responseData: {} },
  { id: 20, triggers: ["tìm giao dịch chuyển khoản cho nguyễn văn a", "tìm giao dịch", "tìm kiếm giao dịch"], responseComponent: 'SearchResultCard', responseData: {} }
];

const proactiveScenarios = [
  { id: 7, responseComponent: 'SuggestionCard',
    responseData: { title: "💡 Mẹo tài chính", message: "Bạn đang chi nhiều cho ăn uống. Giảm 20% để tiết kiệm 1,000,000 VND.", actions: [
      { label: "Đặt ngân sách", actionName: "show_budget_setup", isPrimary: true, icon: "check" },
      { label: "Bỏ qua", actionName: "dismiss", isPrimary: false, icon: "x" }
    ]}
  },
  { id: 12, responseComponent: 'SecurityAlertCard', responseData: {} },
  { id: 16, responseComponent: 'PromotionCard', responseData: {} }
];

export default function AIChat() {
  const [messages, setMessages] = useState([
    {
      id: 1, sender: 'ai', timestamp: new Date(),
      message: '👋 **Chào mừng bạn đến với AI Assistant của PVCombank!**\n\nTôi có thể giúp bạn:\n• Kiểm tra số dư và giao dịch\n• Chuyển tiền và thanh toán\n• Phân tích chi tiêu\n• Tư vấn tài chính\n• Và nhiều hơn nữa!\n\nHãy thử các gợi ý bên dưới hoặc đặt câu hỏi cho tôi! 💬',
    }
  ]);
  
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isOnCall, setIsOnCall] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Call timer
  useEffect(() => {
    let interval = null;
    if (isOnCall) {
      interval = setInterval(() => {
        setCallDuration(duration => duration + 1);
      }, 1000);
    } else if (!isOnCall && callDuration !== 0) {
      clearInterval(interval);
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [isOnCall, callDuration]);

  const formatTime = (date) => {
    return new Intl.DateTimeFormat('vi-VN', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const formatCallTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const findMatchingScenario = (message) => {
    const lowerMessage = message.toLowerCase().trim();
    return demoScenarios.find(scenario => 
      scenario.triggers.some(trigger => 
        lowerMessage.includes(trigger.toLowerCase()) || trigger.toLowerCase().includes(lowerMessage)
      )
    );
  };

  const handleSendMessage = async (message = inputMessage, isUserMessage = true) => {
    if (!message.trim()) return;

    if (isUserMessage) {
      const userMessage = { id: Date.now(), sender: 'user', message, timestamp: new Date() };
      setMessages(prev => [...prev, userMessage]);
    }
    
    setInputMessage('');
    setIsLoading(true);

    const matchingScenario = findMatchingScenario(message);

    setTimeout(() => {
      if (matchingScenario) {
        const aiMessage = {
          id: Date.now() + 1, sender: 'ai', timestamp: new Date(), isCard: true,
          responseComponent: matchingScenario.responseComponent,
          responseData: matchingScenario.responseData || {},
        };
        setMessages(prev => [...prev, aiMessage]);
      } else {
        const aiMessage = {
          id: Date.now() + 1, sender: 'ai', timestamp: new Date(),
          message: "Tôi hiểu bạn đang tìm kiếm hỗ trợ! 🤔\n\nHiện tại tôi có thể giúp bạn với:\n• **Giao dịch**: Chuyển tiền, kiểm tra số dư\n• **Phân tích**: Chi tiêu, xu hướng tài chính\n• **Quản lý**: Tiết kiệm, ngân sách\n• **Tư vấn**: Đầu tư, vay vốn\n\nHãy thử hỏi: *\"Số dư tài khoản\"* hoặc *\"Chuyển tiền\"* nhé! 💡",
        };
        setMessages(prev => [...prev, aiMessage]);
      }
      setIsLoading(false);
    }, 800);
  };
  
  // Proactive messages
  useEffect(() => {
    const timers = [
      setTimeout(() => addProactiveMessage(0), 15000),
      setTimeout(() => addProactiveMessage(2), 45000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const addProactiveMessage = (index) => {
    const scenario = proactiveScenarios[index];
    if (scenario) {
      const aiMessage = {
        id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
        responseComponent: scenario.responseComponent,
        responseData: scenario.responseData,
      };
      setMessages(prev => [...prev, aiMessage]);
    }
  };

  const handleCardAction = (actionName, data = {}) => {
    let responseMessage = {};

    switch (actionName) {
      case 'confirm':
        if (data && data.title && data.title.includes("chuyển tiền")) {
          const details = data.details || [];
          const amountDetail = details.find(d => d.label === "Số tiền");
          const amount = amountDetail ? amountDetail.value : 0;
          
          responseMessage = {
            id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
            responseComponent: 'TransactionSuccessCard',
            responseData: { 
              message: `✅ Chuyển thành công ${amount.toLocaleString('vi-VN')} VND!`,
              newBalance: 46800000 - amount 
            }
          };
        } else {
          responseMessage = {
            id: Date.now(), sender: 'ai', timestamp: new Date(),
            message: "✅ Đã xác nhận thành công! Yêu cầu của bạn đang được xử lý.",
          };
        }
        break;

      case 'select_option':
        if (data && data.name) {
          const confirmData = {
            title: "Xác nhận chuyển tiền",
            details: [
              { label: "Người nhận", value: data.name },
              { label: "Số tài khoản", value: data.accountNumber },
              { label: "Số tiền", value: 500000 }
            ],
            confirmText: "Xác nhận", cancelText: "Hủy"
          };
          responseMessage = {
            id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
            responseComponent: 'ConfirmationCard',
            responseData: confirmData
          };
        }
        break;
      
      case 'show_budget_setup':
        responseMessage = {
          id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
          responseComponent: 'BudgetSetupCard',
          responseData: { category: data.category || 'shopping' }
        };
        break;

      case 'confirm_budget_setup':
        responseMessage = {
          id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
          responseComponent: 'BudgetSuccessCard',
          responseData: { category: data.category, amount: data.amount }
        };
        break;

      case 'submit_transfer':
        if (data && data.recipient && data.amount) {
          const confirmData = {
            title: "Xác nhận chuyển tiền",
            details: [
              { label: "Người nhận", value: data.recipient },
              { label: "Số tài khoản", value: data.accountNumber || "Tự động tìm" },
              { label: "Số tiền", value: parseInt(data.amount) }
            ],
            confirmText: "Xác nhận", cancelText: "Hủy"
          };
          responseMessage = {
            id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
            responseComponent: 'ConfirmationCard',
            responseData: confirmData
          };
        }
        break;

      case 'setup_reminder':
         responseMessage = {
          id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: false,
          message: `🔔 Đã đặt nhắc nhở thanh toán cho "${data.type}" vào lúc ${data.time} ngày ${new Date(data.date).toLocaleDateString('vi-VN')}.`,
        };
        break;

      case 'setup_auto_pay':
        responseMessage = {
          id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
          responseComponent: 'BillSuccessCard',
          responseData: { billCount: 3 }
        };
        break;
      
      case 'apply_loan':
        responseMessage = {
          id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: false,
          message: "📝 Yêu cầu vay của bạn đã được gửi! Chuyên viên của chúng tôi sẽ liên hệ với bạn trong 24 giờ làm việc để thẩm định.",
        };
        break;
        
      case 'confirm_transaction':
        responseMessage = {
            id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: false,
            message: "✅ Cảm ơn bạn đã xác nhận! Giao dịch đã được ghi nhận.",
        };
        break;

      case 'report_fraud':
        responseMessage = {
            id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: false,
            message: "🔒 Thẻ của bạn đã được tạm khóa. Vui lòng liên hệ hotline 1900 1234 để được hỗ trợ khẩn cấp.",
        };
        break;

      case 'view_transactions':
      case 'view_receipt':
      case 'view_transaction_details':
        responseMessage = {
          id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
          responseComponent: 'TransactionDetailCard',
          responseData: { title: "Chi tiết giao dịch" }
        };
        break;

      case 'view_report_in_app':
        setMessages(prev => [...prev, {
          id: Date.now(), sender: 'ai', timestamp: new Date(),
          message: "Đang chuyển bạn đến trang Phân tích tài chính..."
        }]);
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          navigate(createPageUrl("Analytics"));
        }, 500);
        return;

      case 'view_detailed_analysis':
        setMessages(prev => [...prev, {
          id: Date.now(), sender: 'ai', timestamp: new Date(),
          message: "Đang chuyển bạn đến trang Phân tích chi tiết..."
        }]);
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          navigate(createPageUrl("Analytics"));
        }, 500);
        return;

      case 'view_portfolio_suggestions':
        responseMessage = {
          id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
          responseComponent: 'InvestmentPortfolioCard',
          responseData: { riskLevel: data.riskLevel || 'medium' }
        };
        break;

      case 'view_other_portfolios':
        responseMessage = {
          id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
          responseComponent: 'InvestmentOptionsCard',
          responseData: {}
        };
        break;

      case 'improve_score':
        responseMessage = {
          id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
          responseComponent: 'CreditTipsCard',
          responseData: { currentScore: 720 }
        };
        break;

      case 'compare_with_other_banks':
        responseMessage = {
          id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
          responseComponent: 'BankComparisonCard',
          responseData: {}
        };
        break;

      case 'open_savings_account':
        responseMessage = {
          id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
          responseComponent: 'SavingsSuccessCard',
          responseData: { goalName: "Tiết kiệm chung", amount: 10000000 }
        };
        break;

      case 'invest_now':
        responseMessage = {
          id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
          responseComponent: 'InvestmentConfirmCard',
          responseData: { portfolio: data.portfolio, amount: 50000000 }
        };
        break;

      case 'view_savings_details':
        setMessages(prev => [...prev, {
          id: Date.now(), sender: 'ai', timestamp: new Date(),
          message: "Đang chuyển bạn đến trang Tiết kiệm..."
        }]);
        setTimeout(() => navigate(createPageUrl("Savings")), 500);
        return;

      case 'view_bill_schedule':
        responseMessage = {
          id: Date.now(), sender: 'ai', timestamp: new Date(), isCard: true,
          responseComponent: 'SearchResultCard',
          responseData: { title: "Lịch thanh toán hóa đơn" }
        };
        break;

      default:
        responseMessage = {
          id: Date.now(), sender: 'ai', timestamp: new Date(),
          message: `✅ Đã tiếp nhận yêu cầu "${actionName}". Hệ thống đang xử lý...`,
        };
    }

    setMessages(prev => [...prev, responseMessage]);
  };

  const renderMessage = (message) => {
    const isUser = message.sender === 'user';
    
    if (message.isCard) {
      const ComponentToRender = ResponseComponents[message.responseComponent];
      if (!ComponentToRender) return null;
      
      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-start mb-4"
        >
          <div className="w-full max-w-lg">
            {!isUser && (
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 gold-gradient rounded-full flex items-center justify-center">
                  <Bot className="w-3 h-3 text-white" />
                </div>
                <span className="text-xs text-gray-500">AI Assistant</span>
              </div>
            )}
            <ComponentToRender data={message.responseData || {}} onAction={handleCardAction} />
            <p className="text-xs mt-1 text-gray-500 px-2">
              {formatTime(message.timestamp)}
            </p>
          </div>
        </motion.div>
      );
    }
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
      >
        <div className={`max-w-[85%] ${isUser ? 'order-2' : 'order-1'}`}>
          {!isUser && (
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 gold-gradient rounded-full flex items-center justify-center">
                <Bot className="w-3 h-3 text-white" />
              </div>
              <span className="text-xs text-gray-500">AI Assistant</span>
            </div>
          )}
          
          <div className={`rounded-2xl p-4 ${
            isUser 
              ? 'bg-blue-500 text-white' 
              : 'bg-gray-100 text-gray-900'
          }`}>
            <div className="whitespace-pre-line text-sm">
              {message.message.split('**').map((part, index) => 
                index % 2 === 1 ? <strong key={index}>{part}</strong> : part
              )}
            </div>
          </div>
          
          <p className={`text-xs mt-1 ${
            isUser ? 'text-gray-400 text-right' : 'text-gray-500'
          }`}>
            {formatTime(message.timestamp)}
          </p>
        </div>
      </motion.div>
    );
  };

  const quickSuggestions = [
    "Chuyển 1M cho Nguyễn Văn A",
    "Tôi muốn chuyển tiền", 
    "Chuyển 500k cho Tuấn",
    "Số dư của tôi?",
    "Chi tiêu tháng này", 
    "Tiết kiệm đi du lịch",
    "Gợi ý đầu tư",
    "Điểm tín dụng",
    "Thanh toán hóa đơn tự động",
    "So sánh khoản vay",
    "Xu hướng chi tiêu",
    "Lãi suất tiết kiệm",
    "Báo cáo tài chính tháng",
    "Đặt ngân sách mua sắm",
    "Nhắc tôi thanh toán điện",
    "Tìm giao dịch gần đây",
    "Trợ giúp"
  ];

  const toggleVoiceMode = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        handleSendMessage("Số dư tài khoản của tôi là bao nhiêu?");
      }, 2000);
    }
  };

  const toggleCallMode = () => {
    setIsOnCall(!isOnCall);
    if (!isOnCall) {
      // Start call
      setTimeout(() => {
        handleSendMessage("Tôi muốn kiểm tra số dư tài khoản", false);
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 flex flex-col">
      {/* Call Status Bar */}
      <AnimatePresence>
        {isOnCall && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="bg-green-500 text-white px-4 py-3 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <PhoneCall className="w-5 h-5 animate-pulse" />
              <div>
                <span className="font-medium">Cuộc gọi đang hoạt động</span>
                <p className="text-xs opacity-90">Bạn có thể nói để tương tác với AI</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-lg font-mono">{formatCallTime(callDuration)}</span>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={toggleCallMode}
                className="bg-red-500 hover:bg-red-600 text-white"
              >
                Kết thúc
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="bg-white shadow-sm border-b px-4 py-3 flex items-center gap-3">
        <Link to={createPageUrl("Dashboard")} className="p-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
          <Bot className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h1 className="text-lg font-semibold text-gray-900">AI Assistant</h1>
          <p className="text-sm text-gray-500">Trợ lý tài chính thông minh</p>
        </div>
        <Button
          variant={isOnCall ? "destructive" : "outline"}
          size="sm"
          onClick={toggleCallMode}
          className={isOnCall ? 'bg-red-500 hover:bg-red-600' : ''}
        >
          {isOnCall ? <PhoneCall className="w-4 h-4" /> : <Phone className="w-4 h-4" />}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={toggleVoiceMode}
          className={isListening ? 'bg-red-50 border-red-200' : ''}
        >
          {isListening ? <MicOff className="w-4 h-4 text-red-600" /> : <Mic className="w-4 h-4" />}
        </Button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto">
          <AnimatePresence>
            {messages.map((message) => <div key={message.id}>{renderMessage(message)}</div>)}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start mb-4"
              >
                <div className="bg-gray-100 rounded-2xl p-4">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="bg-white border-t p-4">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
            {quickSuggestions.map((suggestion, index) => (
              <Button 
                key={index} 
                variant="outline" 
                size="sm" 
                className="flex-shrink-0 text-xs whitespace-nowrap"
                onClick={() => handleSendMessage(suggestion)}
              >
                {suggestion}
              </Button>
            ))}
          </div>
          
          {isListening || isOnCall ? (
            <div className="flex items-center justify-center py-4">
              <div className={`${isOnCall ? 'bg-green-50' : 'bg-red-50'} rounded-full p-4 flex items-center gap-3`}>
                <div className={`w-3 h-3 ${isOnCall ? 'bg-green-500' : 'bg-red-500'} rounded-full animate-pulse`}></div>
                <span className={`${isOnCall ? 'text-green-700' : 'text-red-700'} font-medium`}>
                  {isOnCall ? 'Đang trong cuộc gọi... Hãy nói!' : 'Đang nghe... Nói gì đi!'}
                </span>
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className={`w-1 ${isOnCall ? 'bg-green-500' : 'bg-red-500'} rounded-full animate-pulse`} 
                         style={{height: `${Math.random() * 20 + 10}px`, animationDelay: `${i * 0.1}s`}} />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex gap-3">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Hỏi tôi bất cứ điều gì về tài chính..."
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputMessage)}
                className="flex-1"
              />
              <Button
                onClick={() => handleSendMessage(inputMessage)}
                disabled={!inputMessage.trim() || isLoading}
                className="gold-gradient text-white px-6"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
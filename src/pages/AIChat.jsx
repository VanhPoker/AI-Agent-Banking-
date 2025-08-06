import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Send, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import MessageBubble from "../components/chat/MessageBubble";

// --- DEMO SCENARIOS DATABASE ---
const demoScenarios = {
    // Kịch bản Chuyển tiền
    chuyen_tien_cu_the: { type: 'transfer_flow', data: { status: 'confirmation', recipient: { name: 'Nguyễn Văn A', account: '123456789' }, amount: 1000000 } },
    chuyen_tien_chung: { type: 'transfer_flow', data: { status: 'user_input_recipient', prompt: '❓ Bạn muốn chuyển tiền cho ai? Vui lòng cung cấp tên hoặc số tài khoản.' } },
    chuyen_tien_khong_ro: { type: 'transfer_flow', data: { status: 'user_selection', nameToSearch: 'Tuấn', options: [{ name: 'Nguyễn Anh Tuấn', account: '0987654321' }, { name: 'Lê Văn Tuấn', account: '0123456789' }] } },
    chuyen_tien_tiet_kiem: { type: 'transfer_flow', data: { status: 'confirmation', recipient: { name: 'Tài khoản tiết kiệm', account: '•••• 5678' }, amount: 1000000 } },
    
    // Kịch bản khác
    xem_so_du: { type: 'balance_inquiry', data: { accounts: [{ name: 'Tài khoản chính', balance: 46800000 }, { name: 'Tiết kiệm', balance: 25000000 }, { name: 'Thẻ tín dụng', balance: -5000000 }], trendData: [{ day: 'T2', balance: 45.5 }, { day: 'T3', balance: 46.2 }, { day: 'T4', balance: 46.1 }, { day: 'T5', balance: 47.5 }, { day: 'T6', balance: 47.3 }, { day: 'T7', balance: 46.9 }, { day: 'CN', balance: 46.8 }], followUp: 'Bạn muốn xem chi tiết giao dịch gần đây không?' } },
    kiem_tra_chi_tieu: { type: 'expense_analysis', data: { voiceResponse: "Tháng này bạn đã chi 12,300,000 VND...", total: 12300000, categories: [{ name: 'Ăn uống', percentage: 40 }, { name: 'Mua sắm', percentage: 30 }, { name: 'Hóa đơn', percentage: 20 }, {name: 'Khác', percentage: 10}] } },
    muc_tieu_tiet_kiem: { type: 'savings_goal', data: { goalName: 'Đi du lịch', initialPrompt: '🌴 Đi du lịch thì tuyệt vời lắm! Để tôi giúp bạn lập kế hoạch tiết kiệm:' } },
    goi_y_tai_chinh: { type: 'text', data: { title: '🔔 Mẹo tài chính', lines: ["Bạn đang chi nhiều cho ăn uống. Giảm 20% để tiết kiệm 1,000,000 VND."], buttons: ['Đặt ngân sách cho ăn uống', 'Bỏ qua'] } },
    tu_van_dau_tu: { type: 'text', data: { title: '📈 Chọn mức độ rủi ro', lines: [], buttons: ['An toàn', 'Trung bình', 'Mạo hiểm', 'Làm bài kiểm tra rủi ro'] } },
    diem_tin_dung: { type: 'credit_score', data: { score: 720, voiceResponse: "Điểm tín dụng của bạn là 720, mức tốt. Bạn có muốn mẹo để cải thiện không?" } },
    thanh_toan_hoa_don: { type: 'text', data: { title: '💡 Chọn hóa đơn thanh toán tự động', lines: [], buttons: ['Điện', 'Internet', 'Nước'] } },
    so_sanh_khoan_vay: { type: 'text', data: { title: '🏦 Chọn loại vay cần so sánh', lines: [], buttons: ['Vay cá nhân', 'Vay mua nhà', 'Vay mua xe'] } },
    canh_bao_gian_lan: { type: 'fraud_alert', data: { title: '⚠️ Giao dịch bất thường', transaction: { amount: 5000000, merchant: 'Cửa hàng điện tử' }, options: ['Báo cáo gian lận', 'Liên hệ hỗ trợ', 'Mở khóa thẻ'] } },
    tim_giao_dich: { type: 'text', data: { title: '🔍 2 giao dịch gần đây cho Nguyễn Văn A', lines: ['• 15/07: 1,000,000 VND', '• 01/07: 500,000 VND'], buttons: ['Xem chi tiết', 'Xuất sao kê'] } },
};

const getAIResponse = (input) => {
    const lower = input.toLowerCase();
    // Chuyển tiền
    if (lower.includes('chuyển') && lower.includes('nguyễn văn a')) return demoScenarios.chuyen_tien_cu_the;
    if (lower.includes('chuyển') && lower.includes('anh tuấn')) return demoScenarios.chuyen_tien_khong_ro;
    if (lower.includes('chuyển') && lower.includes('tiết kiệm')) return demoScenarios.chuyen_tien_tiet_kiem;
    if (lower.includes('chuyển tiền')) return demoScenarios.chuyen_tien_chung;
    // Các kịch bản khác
    if (lower.includes('số dư')) return demoScenarios.xem_so_du;
    if (lower.includes('chi tiêu')) return demoScenarios.kiem_tra_chi_tieu;
    if (lower.includes('tiết kiệm') || lower.includes('lập mục tiêu')) return demoScenarios.muc_tieu_tiet_kiem;
    if (lower.includes('đầu tư')) return demoScenarios.tu_van_dau_tu;
    if (lower.includes('điểm tín dụng')) return demoScenarios.diem_tin_dung;
    if (lower.includes('hóa đơn')) return demoScenarios.thanh_toan_hoa_don;
    if (lower.includes('vay')) return demoScenarios.so_sanh_khoan_vay;
    if (lower.includes('cảnh báo') || lower.includes('gian lận')) return demoScenarios.canh_bao_gian_lan;
    if (lower.includes('tìm giao dịch')) return demoScenarios.tim_giao_dich;
    
    return { type: 'text', message: 'Tôi chưa hiểu yêu cầu. Vui lòng chọn một trong các kịch bản demo có sẵn.' };
};
// --- END DEMO DATA ---

export default function AIChat() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const messagesEndRef = useRef(null);

  const generateId = () => `msg-${Date.now()}-${Math.random()}`;

  useEffect(() => {
    addMessage({ 
        message: "Xin chào! Tôi là trợ lý AI. Hãy chọn một kịch bản demo bên dưới để bắt đầu.", 
        sender: "ai", 
        message_type: "text" 
    }, true);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addMessage = (msg, isInitial = false) => {
    const messageWithId = { ...msg, id: generateId() };
    if (isInitial) {
        setMessages([messageWithId]);
    } else {
        setMessages(prev => [...prev, messageWithId]);
    }
    return messageWithId.id; // Return the ID of the newly added message
  };

  const updateMessage = (id, updates) => {
    setMessages(prev => prev.map(msg => msg.id === id ? { ...msg, ...updates, data: { ...msg.data, ...updates.data } } : msg));
  };

  const handleCardAction = (messageId, actionType, payload) => {
    if (actionType === 'CONFIRM_ACTION') {
      updateMessage(messageId, { data: { status: 'processing' } });
      setTimeout(() => {
        updateMessage(messageId, { data: { status: 'success', newBalance: 45800000 } });
      }, 1500);
    }
    if (actionType === 'SELECT_RECIPIENT') {
      updateMessage(messageId, {
        message_type: 'transfer_flow',
        data: { status: 'confirmation', recipient: payload.selected, amount: 500000 }
      });
    }
    if (actionType === 'CANCEL_ACTION') {
        setMessages(prev => prev.filter(msg => msg.id !== messageId));
        addMessage({ sender: 'ai', message_type: 'text', message: 'Đã hủy giao dịch.' });
    }
  };

  const handleSendMessage = (text) => {
    if (!text || !text.trim()) return;
    addMessage({ message: text, sender: "user", message_type: "text" });
    setInputMessage("");
    
    // Show a thinking indicator and get its ID
    const thinkingId = addMessage({ id: generateId(), sender: 'ai', message_type: 'thinking' });

    setTimeout(() => {
      const response = getAIResponse(text);
      // Replace the thinking message with the actual response, keeping the same ID
      setMessages(prev => prev.map(msg => 
        msg.id === thinkingId ? { ...response, id: thinkingId, sender: 'ai' } : msg
      ));
    }, 1000);
  };
  
  const demoPrompts = [
    { text: 'Chuyển tiền cho Nguyễn Văn A', key: 'chuyen_tien_cu_the' },
    { text: 'Chuyển tiền cho anh Tuấn', key: 'chuyen_tien_khong_ro' },
    { text: 'Xem số dư', key: 'xem_so_du' },
    { text: 'Phân tích chi tiêu', key: 'kiem_tra_chi_tieu' },
    { text: 'Lập mục tiêu tiết kiệm', key: 'muc_tieu_tiet_kiem' },
    { text: 'Kiểm tra điểm tín dụng', key: 'diem_tin_dung' },
    { text: 'Cảnh báo gian lận', key: 'canh_bao_gian_lan' },
    { text: 'Tìm giao dịch', key: 'tim_giao_dich' },
    { text: 'Tư vấn đầu tư', key: 'tu_van_dau_tu' },
  ];

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-yellow-50/20">
      {/* Header */}
      <div className="glass-effect border-b border-white/20 px-4 py-3 flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => navigate(createPageUrl("Dashboard"))} className="rounded-full">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-gray-900">AI Trợ lý tài chính</h1>
            <p className="text-sm text-gray-600">Hỗ trợ thông minh 24/7</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((message) => {
            if (message.message_type === 'thinking') {
                return (
                    <div key={message.id} className="flex gap-3">
                        <div className="w-8 h-8 gold-gradient rounded-full flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <div className="glass-effect rounded-2xl p-4 border-0">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce delay-100"></div>
                                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce delay-200"></div>
                            </div>
                        </div>
                    </div>
                );
            }
            return <MessageBubble key={message.id} message={message} onAction={handleCardAction} />;
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Demo Actions & Input */}
      <div className="glass-effect border-t border-white/20 px-4 py-3 space-y-3">
        <div className="overflow-x-auto pb-2">
            <div className="flex gap-2">
              {demoPrompts.map(({ text, key }) => (
                <Button key={key} variant="outline" className="text-xs h-auto py-2 bg-white/50 border-gray-200 flex-shrink-0" onClick={() => handleSendMessage(text)}>
                  <span>{text}</span>
                </Button>
              ))}
            </div>
        </div>
        <div className="flex items-center gap-3">
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Đặt câu hỏi hoặc chọn một demo..."
            className="flex-1 border-0 bg-white/50 rounded-full px-6 py-3 focus:ring-2 focus:ring-yellow-400"
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputMessage)}
          />
          <Button onClick={() => handleSendMessage(inputMessage)} className="gold-gradient rounded-full w-12 h-12 flex items-center justify-center" disabled={!inputMessage.trim()}>
            <Send className="w-5 h-5 text-white" />
          </Button>
        </div>
      </div>
    </div>
  );
}
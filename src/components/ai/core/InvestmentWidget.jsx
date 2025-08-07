/**
 * InvestmentWidget - Widget tư vấn đầu tư
 */
export const InvestmentWidgetDefinition = {
  type: 'investment',
  name: 'Tư vấn đầu tư',
  shortName: 'investment', 
  description: 'Cung cấp tư vấn và gợi ý đầu tư phù hợp.',
  
  triggers: [
    'đầu tư', 'investment', 'tôi muốn đầu tư', 'tư vấn đầu tư',
    'invest', 'portfolio', 'gợi ý đầu tư'
  ],

  defaultState: {
    step: 'risk_assessment', // risk_assessment, portfolio_suggestion, confirmation
    riskLevel: null,
    portfolio: null,
    investmentAmount: null
  },

  actions: [
    {
      name: 'init',
      description: 'Khởi tạo đánh giá rủi ro',
      handler: async (state, data, actionManager) => {
        // Widget starts with risk assessment step
        return { success: true };
      }
    },
    {
      name: 'setRiskLevel',
      description: 'Đặt mức độ rủi ro đầu tư',
      handler: async (state, { level }, actionManager) => {
        const portfolios = {
          'safe': {
            name: 'Danh mục an toàn',
            allocation: [
              { type: 'Trái phiếu chính phủ', percentage: 60 },
              { type: 'Tiền gửi có kỳ hạn', percentage: 30 },
              { type: 'Quỹ thị trường tiền tệ', percentage: 10 }
            ],
            expectedReturn: '4-6%/năm',
            risk: 'Thấp'
          },
          'moderate': {
            name: 'Danh mục cân bằng',
            allocation: [
              { type: 'Cổ phiếu', percentage: 40 },
              { type: 'Trái phiếu', percentage: 45 },
              { type: 'Quỹ đầu tư', percentage: 15 }
            ],
            expectedReturn: '6-10%/năm',
            risk: 'Trung bình'
          },
          'aggressive': {
            name: 'Danh mục tăng trưởng',
            allocation: [
              { type: 'Cổ phiếu', percentage: 70 },
              { type: 'Quỹ đầu tư', percentage: 20 },
              { type: 'Trái phiếu', percentage: 10 }
            ],
            expectedReturn: '10-15%/năm',
            risk: 'Cao'
          }
        };

        actionManager.updateFlowState(state._metadata.flowId, {
          riskLevel: level,
          portfolio: portfolios[level],
          step: 'portfolio_suggestion'
        });
        
        return { success: true };
      }
    },
    {
      name: 'confirmInvestment',
      description: 'Xác nhận đầu tư',
      handler: async (state, { amount }, actionManager) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          investmentAmount: amount,
          step: 'confirmation'
        });
        return { success: true };
      }
    }
  ]
};
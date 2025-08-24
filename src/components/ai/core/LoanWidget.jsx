/**
 * LoanWidget - Widget so sánh khoản vay
 */
export const LoanWidgetDefinition = {
  type: 'loan',
  name: 'So sánh khoản vay',
  shortName: 'loan',
  description: 'So sánh các sản phẩm vay và tư vấn lựa chọn phù hợp.',

  triggers: [
    'vay tiền',
    'khoản vay',
    'tôi cần vay tiền',
    'so sánh khoản vay',
    'loan',
    'need loan',
    'có lựa chọn nào không'
  ],

  defaultState: {
    step: 'select_type', // select_type, comparison, application
    loanType: null,
    loanOptions: []
  },

  actions: [
    {
      name: 'init',
      description: 'Hiển thị các loại vay',
      handler: async (state, data, actionManager) => {
        const loanTypes = [
          {
            id: 'personal',
            name: 'Vay cá nhân',
            icon: '👤',
            description: 'Không cần tài sản đảm bảo'
          },
          {
            id: 'home',
            name: 'Vay mua nhà',
            icon: '🏠',
            description: 'Lãi suất ưu đãi, thời hạn dài'
          },
          {
            id: 'car',
            name: 'Vay mua xe',
            icon: '🚗',
            description: 'Thủ tục nhanh gọn'
          },
          {
            id: 'business',
            name: 'Vay kinh doanh',
            icon: '💼',
            description: 'Hỗ trợ doanh nghiệp'
          }
        ]

        actionManager.updateFlowState(state._metadata.flowId, {
          loanTypes,
          step: 'select_type'
        })

        return { success: true }
      }
    },
    {
      name: 'selectLoanType',
      description: 'Chọn loại vay để so sánh',
      handler: async (state, { type }, actionManager) => {
        // Generate loan options based on type
        const loanOptions = [
          {
            bank: 'PVCombank',
            rate: '8.5%',
            term: '24 tháng',
            monthlyPayment: 4500000,
            features: ['Không cần tài sản đảm bảo', 'Duyệt nhanh trong 24h']
          },
          {
            bank: 'Vietcombank',
            rate: '9.0%',
            term: '24 tháng',
            monthlyPayment: 4650000,
            features: ['Lãi suất cố định', 'Hỗ trợ trả góp linh hoạt']
          },
          {
            bank: 'Techcombank',
            rate: '8.8%',
            term: '24 tháng',
            monthlyPayment: 4580000,
            features: ['Miễn phí thẩm định', 'Tư vấn 24/7']
          }
        ]

        actionManager.updateFlowState(state._metadata.flowId, {
          loanType: type,
          loanOptions,
          step: 'comparison'
        })

        return { success: true }
      }
    },
    {
      name: 'applyLoan',
      description: 'Đăng ký vay',
      handler: async (state, { selectedBank }, actionManager) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          selectedBank,
          step: 'application'
        })
        return { success: true }
      }
    }
  ]
}

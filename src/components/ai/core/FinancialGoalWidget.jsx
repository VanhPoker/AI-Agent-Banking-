/**
 * FinancialGoalWidget - Widget thiết lập mục tiêu tài chính tổng quát
 */
export const FinancialGoalWidgetDefinition = {
  type: 'financial_goal',
  name: 'Mục tiêu tài chính',
  shortName: 'fin_goal',
  description:
    'Thiết lập các mục tiêu tài chính tổng quát (không chỉ tiết kiệm).',

  triggers: [
    'mục tiêu tài chính',
    'thiết lập mục tiêu tài chính',
    'financial goal',
    'đặt mục tiêu tài chính',
    'lập kế hoạch tài chính'
  ],

  defaultState: {
    step: 'select_type', // select_type, input_details, confirm, completed
    goalType: '',
    goalName: '',
    targetAmount: null,
    timeline: null
  },

  actions: [
    {
      name: 'init',
      description: 'Khởi tạo widget mục tiêu tài chính',
      handler: async (state, data, actionManager) => {
        const goalTypes = [
          { id: 'savings', name: 'Tiết kiệm', icon: '🎯' },
          { id: 'investment', name: 'Đầu tư', icon: '📈' },
          { id: 'debt_payoff', name: 'Trả nợ', icon: '💳' },
          { id: 'emergency_fund', name: 'Quỹ khẩn cấp', icon: '🛡️' },
          { id: 'retirement', name: 'Hưu trí', icon: '🏖️' }
        ]

        actionManager.updateFlowState(state._metadata.flowId, {
          goalTypes,
          step: 'select_type'
        })
        return { success: true }
      }
    },
    {
      name: 'selectGoalType',
      description: 'Chọn loại mục tiêu',
      handler: async (state, { goalType }, actionManager) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          goalType,
          step: 'input_details'
        })
        return { success: true }
      }
    },
    {
      name: 'setGoalDetails',
      description: 'Đặt chi tiết mục tiêu',
      handler: async (
        state,
        { goalName, targetAmount, timeline },
        actionManager
      ) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          goalName,
          targetAmount,
          timeline,
          step: 'confirm'
        })
        return { success: true }
      }
    },
    {
      name: 'confirmGoal',
      description: 'Xác nhận mục tiêu',
      handler: async (state, data, actionManager) => {
        await new Promise((resolve) => setTimeout(resolve, 1000))
        actionManager.updateFlowState(state._metadata.flowId, {
          step: 'completed'
        })
        return { success: true }
      }
    }
  ]
}

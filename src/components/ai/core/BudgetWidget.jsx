/**
 * BudgetWidget - Widget đặt ngân sách chi tiêu
 */
export const BudgetWidgetDefinition = {
  type: 'budget',
  name: 'Đặt ngân sách',
  shortName: 'budget',
  description: 'Giúp người dùng thiết lập ngân sách cho các danh mục chi tiêu.',

  triggers: [
    'đặt ngân sách',
    'ngân sách',
    'tôi muốn đặt ngân sách',
    'đặt ngân sách cho mua sắm',
    'set budget',
    'budget setup',
    'thiết lập ngân sách'
  ],

  defaultState: {
    step: 'select_category', // select_category, input_amount, confirm, completed
    category: '',
    amount: null,
    period: 'monthly',
    currentSpending: null
  },

  actions: [
    {
      name: 'init',
      description: 'Khởi tạo widget đặt ngân sách',
      handler: async (state, data, actionManager) => {
        // If category is pre-selected from trigger
        if (data.category) {
          actionManager.updateFlowState(state._metadata.flowId, {
            category: data.category,
            step: 'input_amount'
          })
        }
        return { success: true }
      }
    },
    {
      name: 'selectCategory',
      description: 'Chọn danh mục chi tiêu',
      handler: async (state, { category }, actionManager) => {
        // Simulate getting current spending for this category
        const currentSpending = {
          'Mua sắm': 3690000,
          'Ăn uống': 4920000,
          'Di chuyển': 1845000,
          'Giải trí': 1230000
        }

        actionManager.updateFlowState(state._metadata.flowId, {
          category,
          currentSpending: currentSpending[category] || 0,
          step: 'input_amount'
        })
        return { success: true }
      }
    },
    {
      name: 'setAmount',
      description: 'Đặt số tiền ngân sách',
      handler: async (state, { amount }, actionManager) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          amount,
          step: 'confirm'
        })
        return { success: true }
      }
    },
    {
      name: 'confirmBudget',
      description: 'Xác nhận và lưu ngân sách',
      handler: async (state, data, actionManager) => {
        // Simulate API call to save budget
        await new Promise((resolve) => setTimeout(resolve, 1000))
        actionManager.updateFlowState(state._metadata.flowId, {
          step: 'completed',
          budgetId: `BUDGET_${Date.now()}`
        })
        return { success: true, message: 'Đã thiết lập ngân sách thành công!' }
      }
    }
  ]
}

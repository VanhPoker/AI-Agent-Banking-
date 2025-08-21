/**
 * SavingsWidget - Widget mục tiêu tiết kiệm (Cải thiện)
 */
export const SavingsWidgetDefinition = {
  type: 'savings',
  name: 'Mục tiêu tiết kiệm',
  shortName: 'savings',
  description: 'Giúp người dùng thiết lập và theo dõi các mục tiêu tiết kiệm.',

  triggers: [
    'tiết kiệm',
    'savings',
    'mục tiêu tiết kiệm',
    'tôi muốn tiết kiệm để đi du lịch',
    'tiết kiệm để đi du lịch',
    'tiết kiệm du lịch',
    'saving goal',
    'save money for travel',
    'mở sổ tiết kiệm mới',
    'sổ tiết kiệm',
    'tài khoản tiết kiệm'
  ],

  defaultState: {
    step: 'select_purpose', // select_purpose, input_goal, input_amount, input_timeline, confirm, completed, account_setup, account_confirm
    goalName: '',
    targetAmount: null,
    timeline: null,
    monthlyContribution: null,
    purpose: null,
    savingsType: 'goal', // goal, account
    actionResult: null
  },

  actions: [
    {
      name: 'init',
      description: 'Khởi tạo widget tiết kiệm',
      handler: async (state, data, actionManager) => {
        if (state.savingsType === 'account') {
          actionManager.updateFlowState(state._metadata.flowId, {
            step: 'account_setup'
          })
        } else if (state.triggerText && state.triggerText.includes('du lịch')) {
          actionManager.updateFlowState(state._metadata.flowId, {
            purpose: 'du lịch',
            goalName: 'Tiết kiệm đi du lịch',
            step: 'input_amount'
          })
        } else {
          // Show purpose selection
          const purposes = [
            { id: 'travel', name: 'Du lịch', icon: '🌍' },
            { id: 'house', name: 'Mua nhà', icon: '🏠' },
            { id: 'car', name: 'Mua xe', icon: '🚗' },
            { id: 'education', name: 'Học tập', icon: '📚' },
            { id: 'wedding', name: 'Đám cưới', icon: '💒' },
            { id: 'emergency', name: 'Dự phòng', icon: '🛡️' },
            { id: 'other', name: 'Khác', icon: '🎯' }
          ]

          actionManager.updateFlowState(state._metadata.flowId, {
            purposes,
            step: 'select_purpose'
          })
        }
        return { success: true }
      }
    },
    {
      name: 'selectPurpose',
      description: 'Chọn mục đích tiết kiệm',
      handler: async (state, { purpose, purposeName }, actionManager) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          purpose,
          goalName: `Tiết kiệm ${purposeName}`,
          step: 'input_amount'
        })
        return { success: true }
      }
    },
    {
      name: 'setTargetAmount',
      description: 'Đặt số tiền mục tiêu',
      handler: async (state, { amount }, actionManager) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          targetAmount: amount,
          step: 'input_timeline'
        })
        return { success: true }
      }
    },
    {
      name: 'setTimeline',
      description: 'Đặt thời gian hoàn thành mục tiêu',
      handler: async (state, { months }, actionManager) => {
        const monthlyAmount = Math.ceil(state.targetAmount / months)
        actionManager.updateFlowState(state._metadata.flowId, {
          timeline: months,
          monthlyContribution: monthlyAmount,
          step: 'confirm'
        })
        return { success: true }
      }
    },
    {
      name: 'confirmGoal',
      description: 'Xác nhận và tạo mục tiêu',
      handler: async (state, data, actionManager) => {
        await new Promise((resolve) => setTimeout(resolve, 1000))
        const actionResult = { action: 'navigate', page: 'Savings' }
        const finalState = actionManager.updateFlowState(
          state._metadata.flowId,
          {
            step: 'completed',
            goalId: `GOAL_${Date.now()}`,
            actionResult
          }
        )
        actionManager.completeFlow(state._metadata.flowId, finalState)
        return {
          success: true,
          message: 'Đã tạo mục tiêu tiết kiệm thành công!'
        }
      }
    },
    {
      name: 'goToSavingsPage',
      description: 'Chuyển đến trang Tiết kiệm',
      handler: async (state, data, actionManager) => {
        // This will be handled by the component to navigate
        return { success: true, action: 'navigate', page: 'Savings' }
      }
    },
    {
      name: 'setupAutoTransfer',
      description: 'Cài đặt chuyển tiền tự động',
      handler: async (state, data, actionManager) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          step: 'setup_auto',
          autoTransferEnabled: true
        })
        return { success: true }
      }
    }
  ]
}

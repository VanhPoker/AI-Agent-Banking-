/**
 * SavingsGoalWidget - Widget quản lý mục tiêu tiết kiệm
 */
export const SavingsGoalWidgetDefinition = {
  type: 'savings',
  name: 'Mục tiêu tiết kiệm',
  shortName: 'savings',
  description: 'Giúp người dùng thiết lập và theo dõi các mục tiêu tiết kiệm.',
  triggers: ['tiết kiệm', 'savings', 'mục tiêu tiết kiệm', 'để dành tiền'],
  defaultState: {
    step: 'input_goal', // input_goal, input_amount, confirm, completed
    goalName: '',
    targetAmount: null,
    monthlyContribution: null
  },
  actions: [
    {
      name: 'setGoalName',
      description: 'Đặt tên cho mục tiêu',
      handler: async (state, { name }, actionManager) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          goalName: name,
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
          step: 'confirm'
        })
        return { success: true }
      }
    },
    {
      name: 'confirmGoal',
      description: 'Xác nhận và tạo mục tiêu',
      handler: async (state, data, actionManager) => {
        // Simulate API call to create goal
        await new Promise((resolve) => setTimeout(resolve, 1000))
        actionManager.updateFlowState(state._metadata.flowId, {
          step: 'completed'
        })
        return { success: true, message: 'Đã tạo mục tiêu thành công!' }
      }
    }
  ]
}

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
      handler: async (state: any, { name }: any, actionManager: any) => {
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
      handler: async (state: any, { amount }: any, actionManager: any) => {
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
      handler: async (state: any, data: any, actionManager: any) => {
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

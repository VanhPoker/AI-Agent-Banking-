
/**
 * SavingsGoalWidget - Thiết lập mục tiêu tiết kiệm
 */
export const SavingsGoalWidgetDefinition = {
  type: 'savingsGoal',
  name: 'Mục tiêu tiết kiệm',
  shortName: 'savings_goal',
  description: 'Thiết lập và theo dõi mục tiêu tiết kiệm cá nhân.',

  triggers: ['mục tiêu tiết kiệm', 'đặt mục tiêu', 'savings goal', 'tiết kiệm'],

  defaultState: {
    step: 'setup', // setup, progress, completed
    goalName: '',
    targetAmount: 0,
    currentAmount: 0,
    deadline: null
  },

  actions: [
    {
      name: 'createGoal',
      description: 'Tạo mục tiêu tiết kiệm mới',
      handler: async (state: any, { name }: { name: any }, actionManager: any) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          goalName: name,
          step: 'setup'
        })
      }
    },
    {
      name: 'setTarget',
      description: 'Đặt số tiền mục tiêu',
      handler: async (state: any, { amount }: { amount: any }, actionManager: any) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          targetAmount: amount,
          step: 'progress'
        })
      }
    },
    {
      name: 'updateProgress',
      description: 'Cập nhật tiến độ tiết kiệm',
      handler: async (state: any, data: any, actionManager: any) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          currentAmount: data.amount,
          step: 'progress'
        })
      }
    }
  ]
}

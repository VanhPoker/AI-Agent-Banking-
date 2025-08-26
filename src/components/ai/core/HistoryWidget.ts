
/**
 * HistoryWidget - Lịch sử giao dịch & hoạt động
 */
export const HistoryWidgetDefinition = {
  type: 'history',
  name: 'Lịch sử',
  shortName: 'history',
  description: 'Xem lịch sử giao dịch và hoạt động tài khoản.',

  triggers: [
    'lịch sử giao dịch',
    'lịch sử',
    'history',
    'giao dịch gần đây',
    'hoạt động tài khoản'
  ],

  defaultState: {
    step: 'list', // list, detail
    transactions: [],
    filter: 'all' // all, income, expense
  },

  actions: [
    {
      name: 'init',
      description: 'Hiển thị lịch sử giao dịch',
      handler: async (state: any, data: any, actionManager: any) => {
        // Fetch transaction history
        const transactions = [
          {
            id: 1,
            date: '2024-01-15',
            description: 'Chuyển khoản cho bạn bè',
            amount: -500000,
            type: 'expense'
          },
          {
            id: 2,
            date: '2024-01-14',
            description: 'Lương tháng 1',
            amount: 15000000,
            type: 'income'
          }
        ]

        actionManager.updateFlowState(state._metadata.flowId, {
          transactions,
          step: 'list'
        })
      }
    }
  ]
}

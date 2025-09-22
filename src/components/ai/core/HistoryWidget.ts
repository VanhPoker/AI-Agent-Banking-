/**
 * HistoryWidget - Widget lịch sử giao dịch
 */
export const HistoryWidgetDefinition = {
  type: 'history',
  name: 'Lịch sử giao dịch',
  shortName: 'history',
  description: 'Xem lịch sử giao dịch theo thời gian.',

  triggers: [
    'lịch sử giao dịch',
    'transaction history',
    'xem lịch sử',
    'lịch sử giao dịch 6 tháng qua',
    'giao dịch gần đây'
  ],

  defaultState: {
    step: 'display', // display
    period: '6_months',
    transactions: [],
    summary: {}
  },

  actions: [
    {
      name: 'init',
      description: 'Load lịch sử giao dịch',
      handler: async (state: any, data: any, actionManager: any) => {
        // Mock transaction history for 6 months
        const transactions = [
          {
            date: '2024-01-16',
            type: 'expense',
            amount: -150000,
            category: 'Transport',
            merchant: 'Grab'
          },
          {
            date: '2024-01-15',
            type: 'transfer',
            amount: -1000000,
            category: 'Transfer',
            merchant: 'Nguyễn Văn A'
          },
          {
            date: '2024-01-14',
            type: 'expense',
            amount: -85000,
            category: 'Shopping',
            merchant: 'Circle K'
          },
          {
            date: '2024-01-13',
            type: 'income',
            amount: 25000000,
            category: 'Salary',
            merchant: 'Công ty XYZ'
          },
          {
            date: '2024-01-10',
            type: 'expense',
            amount: -250000,
            category: 'Food',
            merchant: 'Nhà hàng ABC'
          }
        ]

        const summary = {
          totalIncome: 25000000,
          totalExpense: 1485000,
          netAmount: 25000000 - 1485000,
          transactionCount: transactions.length
        }

        actionManager.updateFlowState(state._metadata.flowId, {
          transactions,
          summary,
          step: 'display'
        })

        return { success: true }
      }
    }
  ]
}

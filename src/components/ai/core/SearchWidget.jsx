/**
 * SearchWidget - Widget tìm kiếm giao dịch
 */
export const SearchWidgetDefinition = {
  type: 'search',
  name: 'Tìm kiếm giao dịch',
  shortName: 'search',
  description: 'Tìm kiếm lịch sử giao dịch theo nhiều tiêu chí.',

  triggers: [
    'tìm giao dịch',
    'tìm kiếm giao dịch',
    'search transaction',
    'tìm giao dịch chuyển khoản cho',
    'lịch sử giao dịch',
    'tìm giao dịch chuyển khoản cho nguyễn văn a gần đây'
  ],

  defaultState: {
    step: 'search_results', // search_results
    searchQuery: '',
    transactions: [],
    filters: {}
  },

  actions: [
    {
      name: 'init',
      description: 'Tìm kiếm giao dịch dựa trên trigger',
      handler: async (state, data, actionManager) => {
        // Extract search info from trigger
        const triggerText = (state.triggerText || '').toLowerCase()
        let searchQuery = ''
        let transactions = []

        if (triggerText.includes('nguyễn văn a')) {
          searchQuery = 'Nguyễn Văn A'
          transactions = [
            {
              id: 'TXN001',
              date: '2024-01-15',
              amount: -1000000,
              recipient: 'Nguyễn Văn A',
              type: 'transfer',
              status: 'completed',
              description: 'Chuyển tiền'
            },
            {
              id: 'TXN002',
              date: '2024-01-08',
              amount: -500000,
              recipient: 'Nguyễn Văn A',
              type: 'transfer',
              status: 'completed',
              description: 'Trả nợ'
            }
          ]
        } else {
          // Generic recent transactions
          transactions = [
            {
              id: 'TXN003',
              date: '2024-01-16',
              amount: -150000,
              recipient: 'Grab',
              type: 'payment',
              status: 'completed',
              description: 'Đi xe'
            },
            {
              id: 'TXN004',
              date: '2024-01-16',
              amount: -85000,
              recipient: 'Circle K',
              type: 'payment',
              status: 'completed',
              description: 'Mua sắm'
            }
          ]
        }

        actionManager.updateFlowState(state._metadata.flowId, {
          searchQuery,
          transactions,
          step: 'search_results'
        })

        return { success: true }
      }
    },
    {
      name: 'viewTransactionDetail',
      description: 'Xem chi tiết giao dịch',
      handler: async (state, { transactionId }, actionManager) => {
        const transaction = state.transactions.find(
          (t) => t.id === transactionId
        )
        actionManager.updateFlowState(state._metadata.flowId, {
          selectedTransaction: transaction,
          step: 'transaction_detail'
        })
        return { success: true }
      }
    }
  ]
}

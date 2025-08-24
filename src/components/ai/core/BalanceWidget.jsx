import { BaseWidget } from './BaseWidget'

/**
 * BalanceWidget - Widget kiểm tra số dư tài khoản
 */

export const BalanceWidgetDefinition = {
  type: 'balance',
  name: 'Kiểm tra số dư',
  shortName: 'balance',
  description: 'Kiểm tra số dư tài khoản và thông tin chi tiết.',

  triggers: [
    'số dư',
    'balance',
    'kiểm tra số dư',
    'tài khoản của tôi',
    'số dư tài khoản của tôi là bao nhiêu'
  ],

  defaultState: {
    step: 'loading', // loading, display
    accounts: [],
    trendData: [],
    actionResult: null
  },

  actions: [
    {
      name: 'init', // Replaces loadBalance
      description: 'Tải thông tin số dư tài khoản',
      handler: async (state, data, actionManager) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500))

        const mockData = {
          accounts: [
            { name: 'Tài khoản chính', balance: 46800000 },
            { name: 'Tiết kiệm', balance: 25000000 },
            { name: 'Thẻ tín dụng', balance: -5000000 }
          ],
          trendData: [
            { day: 'T2', balance: 45.5 },
            { day: 'T3', balance: 46.2 },
            { day: 'T4', balance: 46.1 },
            { day: 'T5', balance: 47.5 },
            { day: 'T6', balance: 47.3 },
            { day: 'T7', balance: 46.9 },
            { day: 'CN', balance: 46.8 }
          ]
        }

        actionManager.updateFlowState(state._metadata.flowId, {
          step: 'display',
          ...mockData
        })
      }
    },
    {
      name: 'viewTransactions',
      description: 'Xem chi tiết lịch sử giao dịch',
      handler: async (state, data, actionManager) => {
        const actionResult = { action: 'navigate', page: 'History' }
        actionManager.updateFlowState(state._metadata.flowId, { actionResult })
        actionManager.completeFlow(state._metadata.flowId, {
          ...state,
          actionResult
        })
        return { success: true, ...actionResult }
      }
    }
  ]
}

export class BalanceWidget extends BaseWidget {
  constructor() {
    super(BalanceWidgetDefinition)
  }
}

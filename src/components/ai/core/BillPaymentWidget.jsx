/**
 * BillPaymentWidget - Widget thanh toán hóa đơn
 */
export const BillPaymentWidgetDefinition = {
  type: 'bill_payment',
  name: 'Thanh toán hóa đơn',
  shortName: 'bills',
  description:
    'Thiết lập thanh toán hóa đơn tự động và quản lý các khoản thanh toán.',

  triggers: [
    'thanh toán hóa đơn',
    'hóa đơn tự động',
    'giúp tôi thiết lập thanh toán hóa đơn tự động',
    'bill payment',
    'auto pay bills',
    'thiết lập hóa đơn'
  ],

  defaultState: {
    step: 'select_bills', // select_bills, setup_schedule, confirmation
    selectedBills: [],
    schedule: null
  },

  actions: [
    {
      name: 'init',
      description: 'Hiển thị danh sách hóa đơn có thể thiết lập',
      handler: async (state, data, actionManager) => {
        const availableBills = [
          {
            id: 'electricity',
            name: 'Hóa đơn điện',
            provider: 'EVN',
            icon: '💡'
          },
          { id: 'internet', name: 'Internet', provider: 'FPT', icon: '🌐' },
          { id: 'water', name: 'Hóa đơn nước', provider: 'Sawaco', icon: '💧' },
          { id: 'phone', name: 'Điện thoại', provider: 'Viettel', icon: '📱' }
        ]

        actionManager.updateFlowState(state._metadata.flowId, {
          availableBills,
          step: 'select_bills'
        })

        return { success: true }
      }
    },
    {
      name: 'selectBill',
      description: 'Chọn hóa đơn để thiết lập',
      handler: async (state, { billId }, actionManager) => {
        const selectedBills = [...(state.selectedBills || []), billId]
        actionManager.updateFlowState(state._metadata.flowId, {
          selectedBills,
          step: 'setup_schedule'
        })
        return { success: true }
      }
    },
    {
      name: 'confirmSchedule',
      description: 'Xác nhận lịch thanh toán',
      handler: async (state, { schedule }, actionManager) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          schedule,
          step: 'confirmation'
        })
        return { success: true }
      }
    }
  ]
}

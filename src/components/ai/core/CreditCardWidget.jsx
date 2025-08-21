/**
 * CreditCardWidget - Đăng ký và quản lý thẻ tín dụng
 */
export const CreditCardWidgetDefinition = {
  type: 'credit_card',
  name: 'Thẻ tín dụng',
  shortName: 'credit_card',
  description: 'Đăng ký và quản lý các sản phẩm thẻ tín dụng.',

  triggers: ['thẻ tín dụng', 'credit card', 'đăng ký thẻ tín dụng mới'],

  defaultState: {
    step: 'select_type', // select_type, application, confirmation
    cardTypes: [],
    selectedCard: null
  },

  actions: [
    {
      name: 'init',
      description: 'Hiển thị các loại thẻ tín dụng',
      handler: async (state, data, actionManager) => {
        const cardTypes = [
          {
            id: 'cashback',
            name: 'PVCombank Cashback',
            icon: '💸',
            feature: 'Hoàn tiền đến 5% mọi chi tiêu'
          },
          {
            id: 'miles',
            name: 'PVCombank TravelMiles',
            icon: '✈️',
            feature: 'Tích lũy dặm bay, tận hưởng du lịch'
          },
          {
            id: 'platinum',
            name: 'PVCombank Platinum',
            icon: '💎',
            feature: 'Đặc quyền thượng lưu, dịch vụ cao cấp'
          }
        ]

        actionManager.updateFlowState(state._metadata.flowId, {
          cardTypes,
          step: 'select_type'
        })
      }
    },
    {
      name: 'selectCard',
      description: 'Chọn một loại thẻ để xem chi tiết và đăng ký',
      handler: async (state, { cardId }, actionManager) => {
        const selectedCard = state.cardTypes.find((c) => c.id === cardId)
        actionManager.updateFlowState(state._metadata.flowId, {
          selectedCard,
          step: 'application'
        })
      }
    },
    {
      name: 'confirmApplication',
      description: 'Xác nhận đăng ký thẻ',
      handler: async (state, data, actionManager) => {
        // Simulate API call for application
        await new Promise((resolve) => setTimeout(resolve, 1500))
        actionManager.updateFlowState(state._metadata.flowId, {
          step: 'confirmation'
        })
      }
    }
  ]
}

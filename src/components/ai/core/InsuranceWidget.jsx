/**
 * InsuranceWidget - Tư vấn bảo hiểm
 */
export const InsuranceWidgetDefinition = {
  type: 'insurance',
  name: 'Tư vấn bảo hiểm',
  shortName: 'insurance',
  description: 'Cung cấp thông tin và tư vấn các gói bảo hiểm.',

  triggers: [
    'tư vấn sản phẩm bảo hiểm',
    'bảo hiểm',
    'insurance',
    'tư vấn bảo hiểm sức khỏe'
  ],

  defaultState: {
    step: 'options', // options
    products: []
  },

  actions: [
    {
      name: 'init',
      description: 'Hiển thị các gói bảo hiểm',
      handler: async (state, data, actionManager) => {
        const products = [
          {
            id: 'health',
            name: 'Bảo hiểm sức khỏe toàn diện',
            provider: 'Manulife',
            premium: 'Từ 300,000/tháng'
          },
          {
            id: 'life',
            name: 'Bảo hiểm nhân thọ',
            provider: 'Prudential',
            premium: 'Linh hoạt'
          },
          {
            id: 'travel',
            name: 'Bảo hiểm du lịch',
            provider: 'Bảo Việt',
            premium: 'Từ 50,000/ngày'
          }
        ]

        actionManager.updateFlowState(state._metadata.flowId, {
          products,
          step: 'options'
        })
      }
    },
    {
      name: 'viewDetails',
      description: 'Xem chi tiết gói bảo hiểm',
      handler: async (state, data, actionManager) => {
        // This handler is a placeholder. Original content was not provided.
        // If this action was intended to view specific product details,
        // its implementation would go here, likely updating state or navigating.
        console.warn(
          'The viewDetails action handler needs specific implementation.'
        )
        return {
          success: false,
          message: 'View details action is a placeholder.'
        }
      }
    },
    {
      name: 'viewAll',
      description: 'Chuyển hướng đến trang sản phẩm bảo hiểm',
      handler: async (state, data, actionManager) => {
        const actionResult = { action: 'navigate', page: 'Insurance' }
        const finalState = actionManager.updateFlowState(
          state._metadata.flowId,
          { actionResult }
        )
        actionManager.completeFlow(state._metadata.flowId, finalState)
        return { success: true }
      }
    }
  ]
}

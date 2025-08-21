/**
 * ComparisonWidget - Widget so sánh lãi suất và sản phẩm
 */
export const ComparisonWidgetDefinition = {
  type: 'comparison',
  name: 'So sánh lãi suất',
  shortName: 'compare',
  description: 'So sánh lãi suất và sản phẩm với các ngân hàng khác.',

  triggers: [
    'so sánh lãi suất',
    'so sánh với ngân hàng khác',
    'lãi suất ngân hàng nào tốt hơn',
    'compare interest rates',
    'bank comparison'
  ],

  defaultState: {
    step: 'select_product', // select_product, comparison_result
    productType: null,
    comparisonData: []
  },

  actions: [
    {
      name: 'init',
      description: 'Hiển thị các sản phẩm có thể so sánh',
      handler: async (state, data, actionManager) => {
        const products = [
          { id: 'savings', name: 'Tiết kiệm', icon: '🏦' },
          { id: 'loan', name: 'Vay vốn', icon: '💰' },
          { id: 'credit_card', name: 'Thẻ tín dụng', icon: '💳' },
          { id: 'investment', name: 'Đầu tư', icon: '📈' }
        ]

        actionManager.updateFlowState(state._metadata.flowId, {
          products,
          step: 'select_product'
        })

        return { success: true }
      }
    },
    {
      name: 'selectProduct',
      description: 'Chọn sản phẩm để so sánh',
      handler: async (state, { productType }, actionManager) => {
        // Mock comparison data
        const comparisonData = [
          {
            bank: 'PVCombank',
            rate: '6.2%',
            features: ['Miễn phí chuyển tiền', '24/7 support']
          },
          {
            bank: 'Vietcombank',
            rate: '5.8%',
            features: ['Mạng lưới rộng', 'Uy tín cao']
          },
          {
            bank: 'Techcombank',
            rate: '6.5%',
            features: ['Công nghệ hiện đại', 'App thân thiện']
          },
          {
            bank: 'BIDV',
            rate: '5.9%',
            features: ['Lãi suất ổn định', 'Dịch vụ đa dạng']
          }
        ]

        actionManager.updateFlowState(state._metadata.flowId, {
          productType,
          comparisonData,
          step: 'comparison_result'
        })

        return { success: true }
      }
    }
  ]
}

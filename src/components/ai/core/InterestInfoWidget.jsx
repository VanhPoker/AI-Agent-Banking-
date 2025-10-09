/**
 * InterestInfoWidget - Widget thông tin lãi suất
 */
export const InterestInfoWidgetDefinition = {
  type: 'interest_info',
  name: 'Thông tin lãi suất',
  shortName: 'interest',
  description:
    'Hiển thị thông tin lãi suất mới nhất của các sản phẩm ngân hàng.',

  triggers: [
    'lãi suất',
    'interest rate',
    'thông tin lãi suất',
    'lãi suất mới nhất',
    'lãi suất hiện tại',
    'lãi suất tiết kiệm hiện tại là bao nhiêu'
  ],

  defaultState: {
    step: 'display', // display
    products: []
  },

  actions: [
    {
      name: 'init',
      description: 'Hiển thị thông tin lãi suất các sản phẩm',
      handler: async (state, data, actionManager) => {
        const products = [
          {
            name: 'Tiết kiệm có kỳ hạn',
            rates: [
              { period: '6 tháng', rate: '5.8%', highlight: false },
              { period: '12 tháng', rate: '6.2%', highlight: true },
              { period: '24 tháng', rate: '6.8%', highlight: false }
            ]
          },
          {
            name: 'Vay cá nhân',
            rates: [
              { period: 'Không tài sản ĐB', rate: '8.5%', highlight: true },
              { period: 'Có tài sản ĐB', rate: '7.2%', highlight: false }
            ]
          },
          {
            name: 'Thẻ tín dụng',
            rates: [
              { period: 'Rút tiền mặt', rate: '18%/năm', highlight: false },
              { period: 'Mua sắm (miễn phí)', rate: '0%', highlight: true }
            ]
          }
        ]

        const marketComparison = {
          techainer: '6.2%',
          market_avg: '5.8%',
          advantage: '+0.4%'
        }

        actionManager.updateFlowState(state._metadata.flowId, {
          products,
          marketComparison,
          step: 'display'
        })

        return { success: true }
      }
    }
  ]
}

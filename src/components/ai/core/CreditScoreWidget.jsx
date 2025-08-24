/**
 * CreditScoreWidget - Widget điểm tín dụng
 */
export const CreditScoreWidgetDefinition = {
  type: 'credit_score',
  name: 'Điểm tín dụng',
  shortName: 'credit',
  description:
    'Kiểm tra và cung cấp thông tin về điểm tín dụng của người dùng.',

  triggers: [
    'điểm tín dụng',
    'credit score',
    'điểm tín dụng của tôi là bao nhiêu',
    'check credit score',
    'credit rating',
    'tín dụng',
    'làm thế nào để cải thiện điểm tín dụng'
  ],

  defaultState: {
    step: 'loading', // loading, display, tips
    score: 0,
    rating: 'N/A',
    factors: [],
    improvements: []
  },

  actions: [
    {
      name: 'init',
      description: 'Tải thông tin điểm tín dụng',
      handler: async (state, data, actionManager) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800))

        const creditData = {
          score: 720,
          rating: 'Tốt',
          factors: [
            {
              factor: 'Lịch sử thanh toán',
              impact: 'Tích cực',
              description: 'Không có thanh toán trễ'
            },
            {
              factor: 'Tỷ lệ sử dụng tín dụng',
              impact: 'Trung tính',
              description: '45% hạn mức'
            },
            {
              factor: 'Thời gian sử dụng',
              impact: 'Tích cực',
              description: '5 năm kinh nghiệm'
            }
          ],
          improvements: [
            'Giảm tỷ lệ sử dụng thẻ tín dụng xuống dưới 30%',
            'Duy trì lịch sử thanh toán đúng hạn',
            'Cân nhắc mở thêm một sản phẩm tín dụng'
          ]
        }

        const nextStep = state.subIntent === 'show_tips' ? 'tips' : 'display'

        actionManager.updateFlowState(state._metadata.flowId, {
          step: nextStep,
          ...creditData
        })

        return { success: true, ...creditData }
      }
    },
    {
      name: 'showTips',
      description: 'Hiển thị mẹo cải thiện điểm tín dụng',
      handler: async (state, data, actionManager) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          step: 'tips'
        })
        return { success: true }
      }
    }
  ]
}

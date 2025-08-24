/**
 * ExpenseWidget - Widget phân tích chi tiêu (Cải thiện)
 */
export const ExpenseWidgetDefinition = {
  type: 'expense',
  name: 'Phân tích chi tiêu',
  shortName: 'expense',
  description: 'Cung cấp phân tích và báo cáo về chi tiêu của người dùng.',

  triggers: [
    'chi tiêu',
    'expense',
    'phân tích chi tiêu',
    'cho tôi biết về chi tiêu tháng này',
    'chi tiêu tháng này',
    'tháng này tiêu gì',
    'spending this month',
    'monthly expense'
  ],

  defaultState: {
    step: 'loading', // loading, display, trend_analysis, category_detail
    period: 'this_month',
    analysisType: 'current', // current, trend
    total: 0,
    categories: [],
    trendData: [],
    voiceResponse: '',
    selectedCategory: null
  },

  actions: [
    {
      name: 'init',
      description: 'Tải dữ liệu chi tiêu',
      handler: async (state, data, actionManager) => {
        await new Promise((resolve) => setTimeout(resolve, 1000))

        if (state.analysisType === 'trend') {
          // Trend analysis for 3 months
          const trendData = [
            {
              month: 'Tháng 5',
              total: 14000000,
              categories: [
                { name: 'Ăn uống', amount: 5600000 },
                { name: 'Mua sắm', amount: 4200000 },
                { name: 'Di chuyển', amount: 2100000 },
                { name: 'Khác', amount: 2100000 }
              ]
            },
            {
              month: 'Tháng 6',
              total: 13000000,
              categories: [
                { name: 'Ăn uống', amount: 5200000 },
                { name: 'Mua sắm', amount: 3900000 },
                { name: 'Di chuyển', amount: 1950000 },
                { name: 'Khác', amount: 1950000 }
              ]
            },
            {
              month: 'Tháng 7',
              total: 12300000,
              categories: [
                { name: 'Ăn uống', amount: 4920000 },
                { name: 'Mua sắm', amount: 3690000 },
                { name: 'Di chuyển', amount: 1845000 },
                { name: 'Khác', amount: 1845000 }
              ]
            }
          ]

          actionManager.updateFlowState(state._metadata.flowId, {
            step: 'trend_analysis',
            analysisType: 'trend',
            trendData,
            voiceResponse:
              'Chi tiêu của bạn đang có xu hướng giảm dần trong 3 tháng qua: từ 14 triệu xuống 12.3 triệu đồng'
          })
        } else {
          // Current month analysis
          const expenseData = {
            total: 12300000,
            categories: [
              { name: 'Ăn uống', percentage: 40, amount: 4920000, icon: '🍔' },
              { name: 'Mua sắm', percentage: 30, amount: 3690000, icon: '🛍️' },
              {
                name: 'Di chuyển',
                percentage: 15,
                amount: 1845000,
                icon: '🚗'
              },
              { name: 'Hóa đơn', percentage: 10, amount: 1230000, icon: '💡' },
              { name: 'Khác', percentage: 5, amount: 615000, icon: '📦' }
            ],
            voiceResponse:
              'Tháng này bạn đã chi 12,300,000 VND. Chi tiêu nhiều nhất cho Ăn uống với 40%.'
          }

          actionManager.updateFlowState(state._metadata.flowId, {
            step: 'display',
            analysisType: 'current',
            ...expenseData
          })
        }

        return { success: true }
      }
    },
    {
      name: 'viewCategoryDetail',
      description: 'Xem chi tiết một danh mục',
      handler: async (state, { category }, actionManager) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          step: 'category_detail',
          selectedCategory: category
        })
        return { success: true }
      }
    },
    {
      name: 'setBudget',
      description: 'Đặt ngân sách cho danh mục',
      handler: async (state, { category }, actionManager) => {
        // Create a budget widget flow
        const budgetFlow = actionManager.createFlow('budget', { category })
        actionManager.completeFlow(state._metadata.flowId)
        return { success: true }
      }
    }
  ]
}

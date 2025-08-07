/**
 * ReportWidget - Widget báo cáo tài chính
 */
export const ReportWidgetDefinition = {
  type: 'report',
  name: 'Báo cáo tài chính',
  shortName: 'report',
  description: 'Tạo và gửi báo cáo tài chính.',
  
  triggers: [
    'báo cáo tài chính', 'financial report', 'gửi báo cáo',
    'gửi cho tôi báo cáo tài chính tháng này', 'báo cáo chi tiêu'
  ],

  defaultState: {
    step: 'generating', // generating, ready, sent
    reportType: 'monthly',
    reportData: {}
  },

  actions: [
    {
      name: 'init',
      description: 'Tạo báo cáo tài chính',
      handler: async (state, data, actionManager) => {
        // Simulate report generation
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const reportData = {
          period: 'Tháng 1/2024',
          totalIncome: 25000000,
          totalExpense: 12300000,
          netSavings: 12700000,
          topCategories: [
            { name: 'Ăn uống', amount: 4920000, percentage: 40 },
            { name: 'Mua sắm', amount: 3690000, percentage: 30 },
            { name: 'Di chuyển', amount: 1845000, percentage: 15 }
          ],
          insights: [
            'Chi tiêu ăn uống giảm 10% so với tháng trước',
            'Tiết kiệm đạt 50.8% thu nhập',
            'Gợi ý giảm chi tiêu mua sắm để tăng tiết kiệm'
          ]
        };

        actionManager.updateFlowState(state._metadata.flowId, {
          reportData,
          step: 'ready'
        });

        return { success: true };
      }
    },
    {
      name: 'sendReport',
      description: 'Gửi báo cáo qua email',
      handler: async (state, data, actionManager) => {
        // Simulate sending email
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        actionManager.updateFlowState(state._metadata.flowId, {
          step: 'sent'
        });

        return { success: true };
      }
    }
  ]
};
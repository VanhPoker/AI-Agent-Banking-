/**
 * PromotionWidget - Quản lý ưu đãi
 */
export const PromotionWidgetDefinition = {
  type: 'promotion',
  name: 'Ưu đãi',
  shortName: 'promo',
  description: 'Kích hoạt và quản lý các chương trình ưu đãi.',

  triggers: ['kích hoạt ưu đãi sinh nhật', 'ưu đãi', 'khuyến mãi', 'promotion'],

  defaultState: {
    step: 'display', // display, activated
    promotion: null
  },

  actions: [
    {
      name: 'init',
      description: 'Hiển thị ưu đãi có sẵn',
        handler: async (state: any, data: any, actionManager: any) => {
        const promotion = {
          id: 'birthday2024',
          name: 'Ưu đãi mừng sinh nhật',
          description:
            'Giảm 50% phí dịch vụ và tặng 100,000 VND vào tài khoản.',
          expiry: '30/07/2024'
        }

        actionManager.updateFlowState(state._metadata.flowId, {
          promotion,
          step: 'display'
        })
      }
    },
    {
      name: 'activate',
      description: 'Kích hoạt ưu đãi',
      handler: async (state: any, data: any, actionManager: any) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          step: 'activated'
        })
      }
    }
  ]
}

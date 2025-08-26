
/**
 * SecurityWidget - Cảnh báo và thiết lập bảo mật
 */
export const SecurityWidgetDefinition = {
  type: 'security',
  name: 'Bảo mật',
  shortName: 'security',
  description: 'Xem cảnh báo và quản lý các thiết lập bảo mật.',

  triggers: ['cảnh báo giao dịch bất thường', 'bảo mật', 'security'],

  defaultState: {
    step: 'overview', // overview
    alerts: []
  },

  actions: [
    {
      name: 'init',
      description: 'Hiển thị thông tin cảnh báo bảo mật',
      handler: async (state: any, data: any, actionManager: any) => {
        const alerts = [
          {
            id: 1,
            type: 'login',
            description: 'Đăng nhập từ thiết bị mới (Chrome on Windows)',
            time: '1 giờ trước',
            severity: 'medium'
          },
          {
            id: 2,
            type: 'transaction',
            description: 'Giao dịch bất thường: 20,000,000 VND tại "Lazada"',
            time: '3 ngày trước',
            severity: 'high'
          }
        ]

        actionManager.updateFlowState(state._metadata.flowId, {
          alerts,
          step: 'overview'
        })
      }
    }
  ]
}

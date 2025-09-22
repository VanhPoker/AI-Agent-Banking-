/**
 * EmergencyWidget - Hỗ trợ tài chính khẩn cấp
 */
export const EmergencyWidgetDefinition = {
  type: 'emergency',
  name: 'Hỗ trợ khẩn cấp',
  shortName: 'emergency',
  description: 'Cung cấp các tùy chọn hỗ trợ tài chính khẩn cấp.',

  triggers: [
    'hỗ trợ tài chính khẩn cấp',
    'cần giúp đỡ khẩn cấp',
    'emergency support'
  ],

  defaultState: {
    step: 'options' // options, confirmation
  },

  actions: [
    {
      name: 'init',
      description: 'Hiển thị các tùy chọn hỗ trợ khẩn cấp',
      handler: async (state: any, data: any, actionManager: any) => {
        const options = [
          { id: 'hotline', name: 'Gọi tổng đài hỗ trợ 24/7', icon: '📞' },
          { id: 'loan', name: 'Đăng ký khoản vay nhanh', icon: '💰' },
          { id: 'card_block', name: 'Khóa thẻ khẩn cấp', icon: '💳' }
        ]

        actionManager.updateFlowState(state._metadata.flowId, {
          options,
          step: 'options'
        })
      }
    },
    {
      name: 'selectOption',
      description: 'Chọn một tùy chọn hỗ trợ',
      handler: async (state: any, { optionId }: any, actionManager: any) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          selectedOption: optionId,
          step: 'confirmation'
        })
        // In a real app, this would trigger further actions like initiating a call or navigating
      }
    }
  ]
}

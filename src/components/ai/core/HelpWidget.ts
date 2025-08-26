
/**
 * HelpWidget - Trợ giúp & Hướng dẫn
 */
export const HelpWidgetDefinition = {
  type: 'help',
  name: 'Trợ giúp',
  shortName: 'help',
  description: 'Cung cấp hướng dẫn và trợ giúp sử dụng ứng dụng.',

  triggers: [
    'trợ giúp',
    'help',
    'hướng dẫn sử dụng',
    'làm thế nào để',
    'tôi không biết cách'
  ],

  defaultState: {
    step: 'faq'
  },

  actions: [
    {
      name: 'init',
      description: 'Hiển thị các câu hỏi thường gặp',
      handler: async (state: any, data: any, actionManager: any) => {
        // This widget is simple, it just displays info.
        actionManager.updateFlowState(state._metadata.flowId, {
          step: 'faq'
        })
      }
    }
  ]
}

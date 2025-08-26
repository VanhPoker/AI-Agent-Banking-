
/**
 * ReminderWidget - Hẹn nhắc thanh toán & công việc
 */
export const ReminderWidgetDefinition = {
  type: 'reminder',
  name: 'Hẹn nhắc',
  shortName: 'reminder',
  description: 'Thiết lập lời nhắc cho các công việc và thanh toán.',

  triggers: [
    'nhắc tôi',
    'hẹn nhắc',
    'reminder',
    'nhắc thanh toán',
    'nhắc nộp tiền'
  ],

  defaultState: {
    step: 'setup', // setup, confirmation
    task: '',
    date: null
  },

  actions: [
    {
      name: 'init',
      description: 'Khởi tạo luồng hẹn nhắc',
      handler: async (state: any, data: any, actionManager: any) => {
        const triggerText = (state.triggerText || '').toLowerCase()
        let task = ''
        if (triggerText.includes('hóa đơn điện')) {
          task = 'Thanh toán hóa đơn điện'
        } else if (triggerText.includes('nộp tiền điện thoại')) {
          task = 'Nộp tiền điện thoại'
        }

        actionManager.updateFlowState(state._metadata.flowId, {
          task,
          step: 'setup'
        })
      }
    },
    {
      name: 'setReminder',
      description: 'Thiết lập lời nhắc',
      handler: async (state: any, { task, date }: { task: any, date: any }, actionManager: any) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          task,
          date,
          step: 'confirmation'
        })
      }
    }
  ]
}

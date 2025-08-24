import { BaseWidget } from './BaseWidget'

const mockRecipients = {
  'nguyễn văn a': { name: 'Nguyễn Văn A', accountNumber: '123456789' },
  'lê thị b': { name: 'Lê Thị B', accountNumber: '987654321' },
  tuấn: [
    { name: 'Nguyễn Anh Tuấn', accountNumber: '0987654321' },
    { name: 'Lê Văn Tuấn', accountNumber: '0123456789' }
  ]
}

export const TransferWidgetDefinition = {
  type: 'transfer',
  name: 'Chuyển tiền',
  shortName: 'transfer',
  description: 'Thực hiện chuyển tiền cho người khác.',

  triggers: [
    'chuyển tiền',
    'transfer money',
    'gửi tiền',
    'send money',
    'chuyển khoản',
    'tôi muốn chuyển tiền'
  ],

  defaultState: {
    step: 'init', // init, input_recipient, disambiguation, input_amount, confirm, processing, completed, error
    amount: null,
    recipientName: null,
    recipient: null, // confirmed recipient object
    recipientType: 'person', // person, internal_savings
    disambiguationOptions: [],
    error: null,
    transactionId: null,
    userInput: ''
  },

  actions: [
    {
      name: 'init',
      description: 'Khởi tạo luồng chuyển tiền, tìm kiếm người nhận',
      handler: async (state, data, actionManager) => {
        const { recipientName, amount, recipientType } = state

        if (recipientType === 'internal_savings') {
          const recipient = {
            name: 'Tài khoản tiết kiệm',
            accountNumber: '...5678'
          }
          if (!amount) {
            actionManager.updateFlowState(state._metadata.flowId, {
              step: 'input_amount',
              recipient
            })
          } else {
            actionManager.updateFlowState(state._metadata.flowId, {
              step: 'confirm',
              recipient,
              amount
            })
          }
          return { success: true }
        }

        if (!recipientName) {
          actionManager.updateFlowState(state._metadata.flowId, {
            step: 'input_recipient'
          })
          return { success: true }
        }

        const potentialRecipients = mockRecipients[recipientName.toLowerCase()]

        if (!potentialRecipients) {
          actionManager.updateFlowState(state._metadata.flowId, {
            step: 'input_recipient',
            error: 'Không tìm thấy người nhận trong danh bạ.',
            suggestions: Object.keys(mockRecipients).map(
              (key) => mockRecipients[key].name || mockRecipients[key][0].name
            )
          })
        } else if (Array.isArray(potentialRecipients)) {
          actionManager.updateFlowState(state._metadata.flowId, {
            step: 'disambiguation',
            disambiguationOptions: potentialRecipients
          })
        } else {
          const finalRecipient = potentialRecipients
          if (!amount) {
            actionManager.updateFlowState(state._metadata.flowId, {
              step: 'input_amount',
              recipient: finalRecipient
            })
          } else {
            actionManager.updateFlowState(state._metadata.flowId, {
              step: 'confirm',
              recipient: finalRecipient,
              amount
            })
          }
        }
        return { success: true }
      }
    },
    {
      name: 'searchRecipient',
      description: 'Tìm kiếm người nhận theo tên',
      handler: async (state, { name }, actionManager) => {
        const lowerName = name.toLowerCase()
        const potentialRecipients = mockRecipients[lowerName]

        if (!potentialRecipients) {
          // Search for partial matches
          const matches = Object.keys(mockRecipients)
            .filter((key) => key.includes(lowerName) || lowerName.includes(key))
            .map((key) => mockRecipients[key])

          if (matches.length === 0) {
            actionManager.updateFlowState(state._metadata.flowId, {
              error: `Không tìm thấy "${name}" trong danh bạ.`,
              suggestions: ['Nguyễn Văn A', 'Lê Thị B', 'Tuấn']
            })
          } else if (matches.length === 1) {
            const recipient = Array.isArray(matches[0])
              ? matches[0][0]
              : matches[0]
            actionManager.updateFlowState(state._metadata.flowId, {
              step: state.amount ? 'confirm' : 'input_amount',
              recipient,
              error: null
            })
          } else {
            const flatMatches = matches.flat()
            actionManager.updateFlowState(state._metadata.flowId, {
              step: 'disambiguation',
              disambiguationOptions: flatMatches,
              error: null
            })
          }
        } else if (Array.isArray(potentialRecipients)) {
          actionManager.updateFlowState(state._metadata.flowId, {
            step: 'disambiguation',
            disambiguationOptions: potentialRecipients,
            error: null
          })
        } else {
          actionManager.updateFlowState(state._metadata.flowId, {
            step: state.amount ? 'confirm' : 'input_amount',
            recipient: potentialRecipients,
            error: null
          })
        }
        return { success: true }
      }
    },
    {
      name: 'selectRecipient',
      description: 'Chọn một người nhận từ danh sách gợi ý',
      handler: async (state, { recipient }, actionManager) => {
        if (!state.amount) {
          actionManager.updateFlowState(state._metadata.flowId, {
            step: 'input_amount',
            recipient
          })
        } else {
          actionManager.updateFlowState(state._metadata.flowId, {
            step: 'confirm',
            recipient
          })
        }
        return { success: true }
      }
    },
    {
      name: 'setAmount',
      description: 'Đặt số tiền chuyển',
      handler: async (state, { amount }, actionManager) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          amount,
          step: state.recipient ? 'confirm' : 'input_recipient'
        })
        return { success: true }
      }
    },
    {
      name: 'confirmTransfer',
      description: 'Xác nhận thực hiện chuyển tiền',
      handler: async (state, data, actionManager) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          step: 'processing'
        })
        // Simulate API call
        return new Promise((resolve) => {
          setTimeout(() => {
            const finalState = actionManager.updateFlowState(
              state._metadata.flowId,
              {
                step: 'completed',
                transactionId: `TXN${Date.now()}`
              }
            )
            actionManager.completeFlow(state._metadata.flowId, finalState)
            resolve({ success: true })
          }, 1500)
        })
      }
    },
    {
      name: 'cancel',
      description: 'Hủy giao dịch',
      handler: (state, data, actionManager) => {
        actionManager.completeFlow(state._metadata.flowId)
        return { success: true }
      }
    }
  ]
}


/**
 * TaxWidget - Tư vấn thuế
 */
export const TaxWidgetDefinition = {
  type: 'tax',
  name: 'Tư vấn thuế',
  shortName: 'tax',
  description: 'Cung cấp thông tin và tư vấn về thuế thu nhập cá nhân.',

  triggers: ['thuế', 'tax', 'tư vấn về thuế', 'thuế thu nhập cá nhân'],

  defaultState: {
    step: 'info'
  },

  actions: [
    {
      name: 'init',
      description: 'Hiển thị thông tin chung về thuế',
      handler: async (state: any, data: any, actionManager: any) => {
        actionManager.updateFlowState(state._metadata.flowId, {
          step: 'info'
        })
      }
    }
  ]
}

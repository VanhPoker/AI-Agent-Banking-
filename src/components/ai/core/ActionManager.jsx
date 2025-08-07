/**
 * ActionManager - Quản lý trung tâm tất cả actions, widgets và states
 * Đây là core của hệ thống AI Agent, đảm bảo tương tác đa kênh (voice, chat, UI)
 */

class ActionManager {
  constructor() {
    this.widgets = new Map(); // Danh sách tất cả widgets đã đăng ký
    this.activeFlows = new Map(); // Các luồng đang hoạt động {flowId: {widgetType, state, timestamp}}
    this.globalState = {}; // State toàn cục (user data, session info)
    this.eventListeners = []; // Listeners cho các sự kiện action
  }

  // === WIDGET REGISTRATION ===
  registerWidget(widgetType, widgetDefinition) {
    this.widgets.set(widgetType, {
      ...widgetDefinition,
      type: widgetType,
      registeredAt: new Date()
    });
    console.log(`Widget registered: ${widgetType}`);
  }

  getAvailableWidgets() {
    return Array.from(this.widgets.values()).map(widget => ({
      type: widget.type,
      name: widget.name,
      shortName: widget.shortName,
      description: widget.description,
      triggers: widget.triggers,
      canCreate: widget.canCreate || true
    }));
  }

  // === FLOW MANAGEMENT ===
  createFlow(widgetType, initialData = {}) {
    const flowId = `${widgetType}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const widget = this.widgets.get(widgetType);
    
    if (!widget) {
      throw new Error(`Widget type ${widgetType} not found`);
    }

    const initialState = {
      ...widget.defaultState,
      ...initialData,
      _metadata: {
        flowId,
        widgetType,
        createdAt: new Date(),
        lastUpdated: new Date(),
        status: 'active'
      }
    };

    this.activeFlows.set(flowId, {
      widgetType,
      state: initialState,
      timestamp: new Date()
    });

    this.emitEvent('flowCreated', { flowId, widgetType, state: initialState });
    return { flowId, state: initialState };
  }

  updateFlowState(flowId, updates) {
    const flow = this.activeFlows.get(flowId);
    if (!flow) {
      console.warn(`Flow ${flowId} not found for update`);
      return null;
    }

    const newState = {
      ...flow.state,
      ...updates,
      _metadata: {
        ...flow.state._metadata,
        lastUpdated: new Date()
      }
    };

    this.activeFlows.set(flowId, {
      ...flow,
      state: newState,
      timestamp: new Date()
    });

    this.emitEvent('flowUpdated', { flowId, state: newState });
    return newState;
  }

  completeFlow(flowId, finalState) {
    const flow = this.activeFlows.get(flowId);
    if (flow) {
      this.emitEvent('flowCompleted', { flowId, finalState: finalState || flow.state });
      this.activeFlows.delete(flowId);
    }
  }

  // === ACTION PROCESSING ===
  async processAction(actionData) {
    const { type, payload, source, flowId } = actionData;

    try {
      let result;

      switch (type) {
        case 'NEW_INTENT':
          result = await this.handleNewIntent(payload, source);
          break;
        
        case 'UPDATE_FIELD':
          result = await this.handleFieldUpdate(flowId, payload, source);
          break;
        
        case 'TRIGGER_ACTION':
          result = await this.handleActionTrigger(flowId, payload, source);
          break;
        
        case 'FLOW_CONTROL':
          result = await this.handleFlowControl(flowId, payload, source);
          break;

        default:
          throw new Error(`Unknown action type: ${type}`);
      }

      this.emitEvent('actionProcessed', { 
        action: actionData, 
        result, 
        timestamp: new Date() 
      });

      return result;

    } catch (error) {
      this.emitEvent('actionError', { 
        action: actionData, 
        error: error.message, 
        timestamp: new Date() 
      });
      throw error;
    }
  }
  
  // IMPROVED NLU (Natural Language Understanding) with better intent recognition
  parseIntentAndEntities(text) {
    const lowerText = text.toLowerCase().trim();
    console.log('Parsing intent from:', lowerText);
    
    // PRIORITY 1: Search patterns (highest priority to avoid conflicts)
    const searchPatterns = [
      /tìm.*giao dịch/i,
      /tìm.*chuyển khoản/i,
      /tìm kiếm.*giao dịch/i,
      /search.*transaction/i
    ];
    
    for (const pattern of searchPatterns) {
      if (pattern.test(lowerText)) {
        const entities = {};
        // Extract recipient name if mentioned
        const recipientMatch = lowerText.match(/cho\s+([^0-9\s]+(?:\s+[^0-9\s]+)*)/i);
        if (recipientMatch) {
          entities.recipientName = recipientMatch[1].trim();
        }
        return { intent: 'search', entities };
      }
    }

    // PRIORITY 2: Emergency patterns
    const emergencyPatterns = [
      /hỗ trợ.*khẩn cấp/i,
      /tài chính khẩn cấp/i,
      /emergency/i
    ];
    
    for (const pattern of emergencyPatterns) {
      if (pattern.test(lowerText)) {
        return { intent: 'emergency', entities: {} };
      }
    }

    // PRIORITY 3: Security patterns  
    const securityPatterns = [
      /cảnh báo.*giao dịch.*bất thường/i,
      /giao dịch.*bất thường/i,
      /security/i,
      /bảo mật/i
    ];
    
    for (const pattern of securityPatterns) {
      if (pattern.test(lowerText)) {
        return { intent: 'security', entities: {} };
      }
    }

    // PRIORITY 4: Promotion patterns
    const promotionPatterns = [
      /kích hoạt.*ưu đãi/i,
      /ưu đãi.*sinh nhật/i,
      /promotion/i,
      /khuyến mãi/i
    ];
    
    for (const pattern of promotionPatterns) {
      if (pattern.test(lowerText)) {
        return { intent: 'promotion', entities: {} };
      }
    }

    // PRIORITY 5: Insurance patterns
    const insurancePatterns = [
      /tư vấn.*bảo hiểm/i,
      /sản phẩm bảo hiểm/i,
      /bảo hiểm.*sức khỏe/i,
      /insurance/i
    ];
    
    for (const pattern of insurancePatterns) {
      if (pattern.test(lowerText)) {
        return { intent: 'insurance', entities: {} };
      }
    }

    // PRIORITY 6: Tax patterns
    const taxPatterns = [
      /tư vấn.*thuế/i,
      /thuế thu nhập/i,
      /thuế.*cá nhân/i,
      /tax/i
    ];
    
    for (const pattern of taxPatterns) {
      if (pattern.test(lowerText)) {
        return { intent: 'tax', entities: {} };
      }
    }

    // PRIORITY 7: Help patterns
    const helpPatterns = [
      /trợ giúp/i,
      /help/i,
      /hướng dẫn/i,
      /không biết cách/i,
      /tôi không biết/i
    ];
    
    for (const pattern of helpPatterns) {
      if (pattern.test(lowerText)) {
        return { intent: 'help', entities: {} };
      }
    }

    // PRIORITY 8: Credit score patterns - should match credit_score widget
    const creditScorePatterns = [
      /điểm tín dụng/i,
      /credit score/i,
      /tín dụng của tôi/i,
      /cải thiện điểm tín dụng/i,
      /làm thế nào để cải thiện/i
    ];
    
    for (const pattern of creditScorePatterns) {
      if (pattern.test(lowerText)) {
        const entities = {};
        if (lowerText.includes('cải thiện') || lowerText.includes('làm thế nào')) {
          entities.subIntent = 'show_tips';
        }
        return { intent: 'credit_score', entities };
      }
    }
    
    // PRIORITY 9: Enhanced Transfer Intent matching
    const transferPatterns = [
      /chuyển ([\d,.]+)k?\s*(?:vnd)? cho (.+)/i,
      /chuyển ([\d,.]+)k?\s*(?:cho|sang)?\s*(.+)/i,
      /gửi ([\d,.]+)k?\s*(?:vnd)? (?:cho|tới|đến) (.+)/i
    ];
    
    for (const pattern of transferPatterns) {
      const match = lowerText.match(pattern);
      if (match) {
        let amount = parseFloat(match[1].replace(/[,.]/g, ''));
        if (lowerText.includes('k') && !lowerText.includes('000')) {
          amount *= 1000;
        }
        
        const recipientName = match[2].trim();
        
        if (recipientName.includes('tài khoản tiết kiệm') || recipientName.includes('tiết kiệm')) {
          return {
            intent: 'transfer',
            entities: {
              amount,
              recipientType: 'internal_savings',
              recipientName: 'Tài khoản tiết kiệm'
            }
          }
        }
        
        return {
          intent: 'transfer',
          entities: {
            amount: amount,
            recipientName: recipientName,
          }
        };
      }
    }

    // PRIORITY 10: History patterns
    const historyPatterns = [
      /lịch sử giao dịch/i,
      /transaction history/i,
      /lịch sử.*tháng/i
    ];
    
    for (const pattern of historyPatterns) {
      if (pattern.test(lowerText)) {
        return { intent: 'history', entities: {} };
      }
    }

    // PRIORITY 11: Report patterns
    const reportPatterns = [
      /báo cáo.*tài chính/i,
      /gửi.*báo cáo/i,
      /financial report/i
    ];
    
    for (const pattern of reportPatterns) {
      if (pattern.test(lowerText)) {
        return { intent: 'report', entities: {} };
      }
    }

    // PRIORITY 12: Interest rate info patterns
    const interestRatePatterns = [
      /lãi suất/i,
      /interest rate/i,
      /thông tin lãi suất/i,
      /lãi suất mới nhất/i,
      /lãi suất hiện tại/i
    ];
    
    for (const pattern of interestRatePatterns) {
      if (pattern.test(lowerText)) {
        return { intent: 'interest_info', entities: {} };
      }
    }

    // PRIORITY 13: Expense trend analysis patterns
    const expenseTrendPatterns = [
      /xu hướng chi tiêu/i,
      /chi tiêu.*xu hướng/i,
      /chi tiêu.*3 tháng/i,
      /trend.*spending/i
    ];
    
    for (const pattern of expenseTrendPatterns) {
      if (pattern.test(lowerText)) {
        return { 
          intent: 'expense', 
          entities: { analysisType: 'trend' }
        };
      }
    }

    // Check all registered widgets for trigger matches (with improved matching)
    for (const widget of this.widgets.values()) {
      for (const trigger of widget.triggers) {
        if (this.improvedFuzzyMatch(lowerText, trigger.toLowerCase())) {
          console.log(`Matched widget: ${widget.type} with trigger: ${trigger}`);
          
          const entities = {};
          
          // Special handling for savings
          if (widget.type === 'savings') {
            if (lowerText.includes('mở sổ tiết kiệm')) {
              entities.savingsType = 'account';
            } else if (lowerText.includes('du lịch')) {
              entities.purpose = 'du lịch';
              entities.goalName = 'Tiết kiệm đi du lịch';
            }
          }

          return { intent: widget.type, entities };
        }
      }
    }

    console.log('No intent matched for:', lowerText);
    return { intent: 'unknown', entities: {} };
  }

  // IMPROVED fuzzy matching with better accuracy
  improvedFuzzyMatch(input, trigger) {
    // Exact match
    if (input.includes(trigger)) return true;
    
    // Key phrase matching - check if all important words in trigger exist in input
    const triggerWords = trigger.split(' ').filter(word => word.length > 2); // Filter out short words
    const inputWords = input.split(' ');
    
    if (triggerWords.length === 0) {
        // If trigger has no "important" words, fall back to simple includes or similarity for short triggers
        return input.includes(trigger) || this.calculateSimilarity(input, trigger) > 0.8;
    }
    
    const matchedWords = triggerWords.filter(triggerWord => 
      inputWords.some(inputWord => 
        inputWord.includes(triggerWord) || triggerWord.includes(inputWord) ||
        this.calculateSimilarity(inputWord, triggerWord) > 0.8
      )
    );
    
    // At least 70% of important trigger words must match
    const matchRatio = matchedWords.length / triggerWords.length;
    return matchRatio >= 0.7;
  }
  
  calculateSimilarity(str1, str2) {
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;
    
    if (longer.length === 0) return 1.0;
    
    const editDistance = this.levenshteinDistance(longer, shorter);
    return (longer.length - editDistance) / longer.length;
  }
  
  levenshteinDistance(str1, str2) {
    const matrix = [];
    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i];
    }
    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j;
    }
    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }
    return matrix[str2.length][str1.length];
  }

  async handleNewIntent(payload, source) {
    const { intent: rawIntent, triggerText } = payload;
    
    const { intent, entities } = this.parseIntentAndEntities(triggerText || rawIntent);
    const initialData = { ...entities, triggerText: triggerText || rawIntent };

    const matchedWidget = this.widgets.get(intent);

    if (!matchedWidget) {
      return { 
        success: false, 
        error: `Không thể hiểu yêu cầu: "${rawIntent}"`,
        suggestions: this.getSuggestedIntents(rawIntent)
      };
    }

    const { flowId, state } = this.createFlow(matchedWidget.type, initialData);
    
    // FIXED: Auto-trigger init action but prevent infinite loops
    if (matchedWidget.actions.some(a => a.name === 'init')) {
        // Add delay and check to prevent infinite loops
        setTimeout(() => {
          const currentFlow = this.activeFlows.get(flowId);
          if (currentFlow && !currentFlow.state._initTriggered) {
            this.updateFlowState(flowId, { _initTriggered: true });
            this.handleActionTrigger(flowId, { actionName: 'init' }, 'SYSTEM');
          }
        }, 100);
    }

    return {
      success: true,
      action: 'createFlow',
      flowId,
      widgetType: matchedWidget.type,
      state,
      source
    };
  }

  async handleFieldUpdate(flowId, payload, source) {
    const { field, value } = payload;
    const flow = this.activeFlows.get(flowId);
    
    if (!flow) {
      return { success: false, error: `Flow ${flowId} not found` };
    }

    const newState = this.updateFlowState(flowId, { [field]: value });

    return {
      success: true,
      action: 'updateField',
      flowId,
      field,
      value,
      state: newState,
      source
    };
  }

  async handleActionTrigger(flowId, payload, source) {
    const { actionName, data = {} } = payload;
    const flow = this.activeFlows.get(flowId);
    
    if (!flow) {
      return { success: false, error: `Flow ${flowId} not found` };
    }

    const widget = this.widgets.get(flow.widgetType);
    const actionDef = widget.actions.find(a => a.name === actionName);

    if (!actionDef) {
      return { success: false, error: `Action ${actionName} not found in widget ${flow.widgetType}` };
    }

    // Execute action handler
    const result = await actionDef.handler(flow.state, data, this);

    return {
      success: true,
      action: 'triggerAction',
      flowId,
      actionName,
      result, // The result from the handler
      source
    };
  }

  async handleFlowControl(flowId, payload, source) {
    const { action } = payload;
    
    if (action === 'cancel' || action === 'close') {
      this.completeFlow(flowId);
      return { success: true, action: 'flowCanceled' };
    }

    return { success: false, error: `Unknown flow control action: ${action}` };
  }

  // === UTILITY METHODS ===
  getActiveFlows() {
    return Array.from(this.activeFlows.entries()).map(([flowId, flow]) => ({
      flowId,
      widgetType: flow.widgetType,
      state: flow.state,
      timestamp: flow.timestamp
    }));
  }

  getFlowState(flowId) {
    const flow = this.activeFlows.get(flowId);
    return flow ? flow.state : null;
  }

  getSuggestedIntents(intent) {
    return Array.from(this.widgets.values())
      .map(widget => ({ 
        name: widget.name, 
        triggers: widget.triggers.slice(0, 1) 
      }))
      .slice(0, 3);
  }

  // === EVENT SYSTEM ===
  addEventListener(callback) {
    this.eventListeners.push(callback);
  }

  removeEventListener(callback) {
    this.eventListeners = this.eventListeners.filter(listener => listener !== callback);
  }

  emitEvent(eventType, data) {
    this.eventListeners.forEach(listener => {
      try {
        listener(eventType, data);
      } catch (error) {
        console.error('Event listener error:', error);
      }
    });
  }
}

export default ActionManager;
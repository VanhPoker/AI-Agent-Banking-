class TransactionManager {
  constructor() {
    this.activeTransactions = new Map(); // Map<transactionId, transactionData>
    this.transactionStates = new Map(); // Map<transactionId, state>
  }

  // Kiểm tra xem transaction có đang active không
  isTransactionActive(transactionId) {
    return this.activeTransactions.has(transactionId);
  }

  // Kiểm tra xem transaction có đang trong trạng thái pending/processing không
  isTransactionPending(transactionId) {
    const state = this.transactionStates.get(transactionId);
    return state === 'confirm' || state === 'processing';
  }

  // Bắt đầu transaction mới
  startTransaction(transactionId, data) {
    if (this.isTransactionActive(transactionId)) {
      console.warn(`Transaction ${transactionId} is already active`);
      return false;
    }

    this.activeTransactions.set(transactionId, {
      ...data,
      startedAt: new Date().toISOString(),
      status: 'active'
    });
    
    this.transactionStates.set(transactionId, 'confirm');
    
    console.log(`Started transaction: ${transactionId}`);
    return true;
  }

  // Cập nhật trạng thái transaction
  updateTransactionState(transactionId, newState) {
    if (!this.isTransactionActive(transactionId)) {
      console.warn(`Cannot update non-active transaction: ${transactionId}`);
      return false;
    }

    const currentState = this.transactionStates.get(transactionId);
    this.transactionStates.set(transactionId, newState);
    
    console.log(`Transaction ${transactionId} state: ${currentState} → ${newState}`);
    return true;
  }

  // Kết thúc transaction (completed/cancelled)
  endTransaction(transactionId, finalState = 'completed') {
    if (!this.isTransactionActive(transactionId)) {
      console.warn(`Cannot end non-active transaction: ${transactionId}`);
      return false;
    }

    const transaction = this.activeTransactions.get(transactionId);
    transaction.status = finalState;
    transaction.endedAt = new Date().toISOString();

    // Xóa khỏi active transactions
    this.activeTransactions.delete(transactionId);
    this.transactionStates.delete(transactionId);
    
    console.log(`Ended transaction: ${transactionId} with state: ${finalState}`);
    return true;
  }

  // Lấy thông tin transaction
  getTransaction(transactionId) {
    return this.activeTransactions.get(transactionId);
  }

  // Lấy tất cả active transactions
  getActiveTransactions() {
    return Array.from(this.activeTransactions.entries());
  }

  // Cleanup timeout transactions
  cleanupTimeoutTransactions(timeoutMs = 300000) { // 5 minutes default
    const now = new Date();
    const toRemove = [];

    for (const [transactionId, transaction] of this.activeTransactions) {
      const startTime = new Date(transaction.startedAt);
      if (now - startTime > timeoutMs) {
        toRemove.push(transactionId);
      }
    }

    toRemove.forEach(transactionId => {
      console.log(`Cleaning up timeout transaction: ${transactionId}`);
      this.endTransaction(transactionId, 'timeout');
    });

    return toRemove.length;
  }
}

// Singleton instance
export const transactionManager = new TransactionManager();

// Auto cleanup every 5 minutes
setInterval(() => {
  transactionManager.cleanupTimeoutTransactions();
}, 300000);
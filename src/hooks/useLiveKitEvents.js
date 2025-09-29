import { useEffect } from 'react'

/**
 * Custom hook để quản lý tất cả các event listeners từ LiveKit
 * Tập trung hóa việc lắng nghe các sự kiện và dọn dẹp
 */
export const useLiveKitEvents = ({
  onRpcTransaction,
  onTransactionCompleted,
  onShowAccounts,
  onShowUserInfo,
  onShowAccountDetail,
  onShowTransactionHistory,
  onShowOtpWidget,
  onShowEkycWidget,
  onShowInvoiceList,
  onShowInvoice,
  onShowPaidInvoice,
  onShowAccountChoice,
  onShowAccountChoices,
  onShowBlockedAccounts,
  onShowInvoiceComparison,
  onAccountBlockStatus,
  onAccountUnblockStatus
}) => {
  useEffect(() => {
    console.log('🎧 Setting up all LiveKit event listeners')

    // RPC Transaction Events
    if (onRpcTransaction) {
      window.addEventListener('livekit-rpc-transaction', onRpcTransaction)
    }

    if (onTransactionCompleted) {
      window.addEventListener('livekit-transaction-completed', onTransactionCompleted)
    }

    // Account Events
    if (onShowAccounts) {
      window.addEventListener('livekit-show-accounts', onShowAccounts)
    }

    if (onShowUserInfo) {
      window.addEventListener('livekit-show-user-info', onShowUserInfo)
    }

    if (onShowAccountDetail) {
      window.addEventListener('livekit-show-account-detail', onShowAccountDetail)
    }

    if (onShowTransactionHistory) {
      window.addEventListener('livekit-show-transaction-history', onShowTransactionHistory)
    }

    // Widget Events
    if (onShowOtpWidget) {
      window.addEventListener('livekit-show-otp-widget', onShowOtpWidget)
    }

    if (onShowEkycWidget) {
      window.addEventListener('livekit-show-ekyc-widget', onShowEkycWidget)
    }

    // Invoice Events
    if (onShowInvoiceList) {
      window.addEventListener('livekit-show-invoice-list', onShowInvoiceList)
    }

    if (onShowInvoice) {
      window.addEventListener('livekit-show-invoice', onShowInvoice)
    }

    if (onShowPaidInvoice) {
      window.addEventListener('livekit-show-paid-invoice', onShowPaidInvoice)
    }

    // Account Choice Events
    if (onShowAccountChoice) {
      window.addEventListener('livekit-show-account-choice', onShowAccountChoice)
    }

    if (onShowAccountChoices) {
      window.addEventListener('livekit-show-account-choices', onShowAccountChoices)
    }

    if (onShowBlockedAccounts) {
      window.addEventListener('livekit-show-blocked-accounts', onShowBlockedAccounts)
    }

    if (onShowInvoiceComparison) {
      window.addEventListener('livekit-show-invoice-comparison', onShowInvoiceComparison)
    }

    // Account Block Status Events
    if (onAccountBlockStatus) {
      window.addEventListener('livekit-account-block-status', onAccountBlockStatus)
    }

    if (onAccountUnblockStatus) {
      window.addEventListener('livekit-account-unblock-status', onAccountUnblockStatus)
    }

    // Cleanup function
    return () => {
      console.log('🧹 Cleaning up all LiveKit event listeners')

      if (onRpcTransaction) {
        window.removeEventListener('livekit-rpc-transaction', onRpcTransaction)
      }

      if (onTransactionCompleted) {
        window.removeEventListener('livekit-transaction-completed', onTransactionCompleted)
      }

      if (onShowAccounts) {
        window.removeEventListener('livekit-show-accounts', onShowAccounts)
      }

      if (onShowUserInfo) {
        window.removeEventListener('livekit-show-user-info', onShowUserInfo)
      }

      if (onShowAccountDetail) {
        window.removeEventListener('livekit-show-account-detail', onShowAccountDetail)
      }

      if (onShowTransactionHistory) {
        window.removeEventListener('livekit-show-transaction-history', onShowTransactionHistory)
      }

      if (onShowOtpWidget) {
        window.removeEventListener('livekit-show-otp-widget', onShowOtpWidget)
      }

      if (onShowEkycWidget) {
        window.removeEventListener('livekit-show-ekyc-widget', onShowEkycWidget)
      }

      if (onShowInvoiceList) {
        window.removeEventListener('livekit-show-invoice-list', onShowInvoiceList)
      }

      if (onShowInvoice) {
        window.removeEventListener('livekit-show-invoice', onShowInvoice)
      }

      if (onShowPaidInvoice) {
        window.removeEventListener('livekit-show-paid-invoice', onShowPaidInvoice)
      }

      if (onShowAccountChoice) {
        window.removeEventListener('livekit-show-account-choice', onShowAccountChoice)
      }

      if (onShowAccountChoices) {
        window.removeEventListener('livekit-show-account-choices', onShowAccountChoices)
      }

      if (onShowBlockedAccounts) {
        window.removeEventListener('livekit-show-blocked-accounts', onShowBlockedAccounts)
      }

      if (onShowInvoiceComparison) {
        window.removeEventListener('livekit-show-invoice-comparison', onShowInvoiceComparison)
      }

      if (onAccountBlockStatus) {
        window.removeEventListener('livekit-account-block-status', onAccountBlockStatus)
      }

      if (onAccountUnblockStatus) {
        window.removeEventListener('livekit-account-unblock-status', onAccountUnblockStatus)
      }
    }
  }, [
    onRpcTransaction,
    onTransactionCompleted,
    onShowAccounts,
    onShowUserInfo,
    onShowAccountDetail,
    onShowTransactionHistory,
    onShowOtpWidget,
    onShowEkycWidget,
    onShowInvoiceList,
    onShowInvoice,
    onShowPaidInvoice,
    onShowAccountChoice,
    onShowAccountChoices,
    onShowBlockedAccounts,
    onShowInvoiceComparison,
    onAccountBlockStatus,
    onAccountUnblockStatus
  ])
}

import TransferWidgetComponent from './widgets/TransferWidgetComponent'
import AccountListWidget from './widgets/AccountListWidget'
import UserInfoWidget from './widgets/UserInfoWidget'
import AccountDetailWidget from './widgets/AccountDetailWidget'
import TransactionHistoryWidget from './widgets/TransactionHistoryWidget'
import OtpInputWidget from './widgets/OtpInputWidget'
import EkycCameraWidget from './widgets/EkycCameraWidget'
import UnpaidInvoiceWidget from './widgets/UnpaidInvoiceWidget'
import InvoiceDetailWidget from './widgets/InvoiceDetailWidget'
import PaidInvoiceWidget from './widgets/PaidInvoiceWidget'
import AccountChoiceWidget from './widgets/AccountChoiceWidget'
import AccountChoicesWidget from './widgets/AccountChoicesWidget'
import BlockedAccountsWidget from './widgets/BlockedAccountsWidget'
import HelpWidgetComponent from './widgets/HelpWidgetComponent'
import SecurityWidgetComponent from './widgets/SecurityWidgetComponent'
import TaxWidgetComponent from './widgets/TaxWidgetComponent'
import EmergencyWidgetComponent from './widgets/EmergencyWidgetComponent'

// THÊM: nhận prop onSetInputMessage
export default function WidgetRenderer({
  widgetType,
  state,
  flowId,
  onAction,
  onSetInputMessage
}) {
  console.log('🔧 WidgetRenderer called:', { widgetType, state, flowId })

  const renderWidget = () => {
    switch (widgetType) {
      case 'transfer':
        return (
          <TransferWidgetComponent
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )

      case 'accountList':
        return (
          <AccountListWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )

      case 'userInfo':
        return (
          <UserInfoWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )

      case 'accountDetail':
        return (
          <AccountDetailWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )

      case 'transactionHistory':
        return (
          <TransactionHistoryWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )
        
      case 'otpInput':
        return (
          <OtpInputWidget
            state={state}
            onSubmit={(otp) =>
              state.resolve && state.resolve(JSON.stringify({ otp }))
            }
          />
        )
        
      case 'ekycCamera':
        return (
          <EkycCameraWidget
            state={state}
            onDone={() => {
              state.resolve &&
                state.resolve(JSON.stringify({ ekycResult: 'success' }))
              // Gọi callback xóa widget nếu có
              if (state.removeSelf) state.removeSelf()
            }}
          />
        )
        
      case 'unpaidInvoice':
        return (
          <UnpaidInvoiceWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )
        
      case 'invoiceDetail':
        return (
          <InvoiceDetailWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )
        
      case 'paidInvoice':
        return (
          <PaidInvoiceWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )
        
      case 'accountChoice':
        return (
          <AccountChoiceWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )
        
      case 'accountChoices':
        return (
          <AccountChoicesWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )
        
      case 'blockedAccounts':
        return (
          <BlockedAccountsWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )
        
      case 'help':
        return (
          <HelpWidgetComponent
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )
        
      case 'security':
        return (
          <SecurityWidgetComponent
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )
        
      case 'tax':
        return (
          <TaxWidgetComponent
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )
        
      case 'emergency':
        return (
          <EmergencyWidgetComponent
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        )
        
      default:
        return (
          <div className='p-4 bg-gray-100 rounded-lg'>
            <p className='text-sm text-gray-600'>
              Widget type "{widgetType}" không được hỗ trợ
            </p>
          </div>
        )
    }
  }

  return renderWidget()
}

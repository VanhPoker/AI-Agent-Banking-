import TransferWidgetComponent from './widgets/TransferWidgetComponent';
import AccountListWidget from './widgets/AccountListWidget';
import UserInfoWidget from './widgets/UserInfoWidget';
import AccountDetailWidget from './widgets/AccountDetailWidget';
import TransactionHistoryWidget from './widgets/TransactionHistoryWidget';

// THÊM: nhận prop onSetInputMessage
export default function WidgetRenderer({ widgetType, state, flowId, onAction, onSetInputMessage }) {
  console.log('🔧 WidgetRenderer called:', { widgetType, state, flowId });

  const renderWidget = () => {
    switch (widgetType) {
      case 'transfer':
        return (
          <TransferWidgetComponent
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage} // TRUYỀN XUỐNG
          />
        );
        
      case 'accountList':
        return (
          <AccountListWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        );
        
      case 'userInfo':
        return (
          <UserInfoWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        );
        
      case 'accountDetail':
        return (
          <AccountDetailWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        );
        
      case 'transactionHistory':
        return (
          <TransactionHistoryWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
            onSetInputMessage={onSetInputMessage}
          />
        );
    }
  };

  return renderWidget();
}
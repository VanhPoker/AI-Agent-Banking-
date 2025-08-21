import TransferWidgetComponent from './widgets/TransferWidgetComponent';
import AccountListWidget from './widgets/AccountListWidget';
import UserInfoWidget from './widgets/UserInfoWidget';
import AccountDetailWidget from './widgets/AccountDetailWidget';

export default function WidgetRenderer({ widgetType, state, flowId, onAction }) {
  console.log('🔧 WidgetRenderer called:', { widgetType, state, flowId });

  const renderWidget = () => {
    switch (widgetType) {
      case 'transfer':
        return (
          <TransferWidgetComponent
            state={state}
            onAction={onAction}
            flowId={flowId}
          />
        );
        
      case 'accountList':
        return (
          <AccountListWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
          />
        );
        
      case 'userInfo':
        return (
          <UserInfoWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
          />
        );
        
      case 'accountDetail':
        return (
          <AccountDetailWidget
            state={state}
            onAction={onAction}
            flowId={flowId}
          />
        );

      
    }
  };

  return renderWidget();
}
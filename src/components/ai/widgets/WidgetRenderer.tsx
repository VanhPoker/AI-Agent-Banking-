import React from 'react';

// Import all widget components
import TransferWidgetComponent from './TransferWidgetComponent';
import BalanceWidgetComponent from './BalanceWidgetComponent';
import ExpenseWidgetComponent from './ExpenseWidgetComponent';
import SavingsWidgetComponent from './SavingsWidgetComponent';
import CreditScoreWidgetComponent from './CreditScoreWidgetComponent';
import InvestmentWidgetComponent from './InvestmentWidgetComponent';
import BillPaymentWidgetComponent from './BillPaymentWidgetComponent';
import LoanWidgetComponent from './LoanWidgetComponent';
import BudgetWidgetComponent from './BudgetWidgetComponent';
import FinancialGoalWidgetComponent from './FinancialGoalWidgetComponent';
import ComparisonWidgetComponent from './ComparisonWidgetComponent';
import ReminderWidgetComponent from './ReminderWidgetComponent';
import SearchWidgetComponent from './SearchWidgetComponent';
import HistoryWidgetComponent from './HistoryWidgetComponent';
import ReportWidgetComponent from './ReportWidgetComponent';
import InterestInfoWidgetComponent from './InterestInfoWidgetComponent';
import EmergencyWidgetComponent from './EmergencyWidgetComponent';
import SecurityWidgetComponent from './SecurityWidgetComponent';
import PromotionWidgetComponent from './PromotionWidgetComponent';
import InsuranceWidgetComponent from './InsuranceWidgetComponent';
import HelpWidgetComponent from './HelpWidgetComponent';
import TaxWidgetComponent from './TaxWidgetComponent';
import CreditCardWidgetComponent from './CreditCardWidgetComponent';
import AccountSelectionModal from './AccountSelectionModal';

interface WidgetComponentProps {
  state: any;
  onAction: (action: any) => void;
  flowId: string;
}

type WidgetComponent = React.ComponentType<WidgetComponentProps>;

const WidgetComponents: Record<string, WidgetComponent> = {
  transfer: TransferWidgetComponent,
  balance: BalanceWidgetComponent,
  expense: ExpenseWidgetComponent,
  savings: SavingsWidgetComponent,
  credit_score: CreditScoreWidgetComponent,
  investment: InvestmentWidgetComponent,
  bill_payment: BillPaymentWidgetComponent,
  loan: LoanWidgetComponent,
  budget: BudgetWidgetComponent,
  financial_goal: FinancialGoalWidgetComponent,
  comparison: ComparisonWidgetComponent,
  reminder: ReminderWidgetComponent,
  search: SearchWidgetComponent,
  history: HistoryWidgetComponent,
  report: ReportWidgetComponent,
  interest_info: InterestInfoWidgetComponent,
  emergency: EmergencyWidgetComponent,
  security: SecurityWidgetComponent,
  promotion: PromotionWidgetComponent,
  insurance: InsuranceWidgetComponent,
  help: HelpWidgetComponent,
  tax: TaxWidgetComponent,
  credit_card: CreditCardWidgetComponent
};

interface WidgetRendererProps {
  widgetType: string;
  state: any;
  onAction: (action: any) => void;
  flowId: string;
}

export default function WidgetRenderer({ widgetType, state, onAction, flowId }: WidgetRendererProps): JSX.Element {
  const WidgetComponent = WidgetComponents[widgetType];
  
  if (!WidgetComponent) {
    return (
      <>
        {/* AccountSelectionModal luôn được render để lắng nghe sự kiện */}
        <AccountSelectionModal />
        
        <div className="p-3 my-2 border border-red-200 bg-red-50 rounded-lg text-xs text-red-700">
          <p><strong>Lỗi giao diện:</strong> Không tìm thấy Widget UI cho loại: <strong>{widgetType}</strong></p>
          <p className="mt-1">Các widget khả dụng: {Object.keys(WidgetComponents).join(', ')}</p>
        </div>
      </>
    );
  }

  try {
    return (
      <>
        {/* AccountSelectionModal luôn được render để lắng nghe sự kiện */}
        <AccountSelectionModal />
        
        <WidgetComponent 
          state={state} 
          onAction={onAction} 
          flowId={flowId}
        />
      </>
    );
  } catch (error) {
    console.error("Error rendering widget:", widgetType, error);
    return (
      <>
        {/* AccountSelectionModal luôn được render để lắng nghe sự kiện */}
        <AccountSelectionModal />
        
        <div className="p-3 my-2 border border-red-200 bg-red-50 rounded-lg text-xs text-red-700">
          <p><strong>Lỗi render widget:</strong> {(error as Error).message}</p>
        </div>
      </>
    );
  }
}

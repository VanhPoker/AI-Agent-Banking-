import React, { useState, useEffect } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export default function AccountSelectionModal() {
  const [accounts, setAccounts] = useState([]);
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    const handleAccountSelection = (event) => {
      const { accounts } = event.detail;
      if (Array.isArray(accounts) && accounts.length > 0) {
        setAccounts(accounts);
        setVisible(true);
      }
    };
    
    window.addEventListener('livekit-account-selection', handleAccountSelection);
    
    return () => {
      window.removeEventListener('livekit-account-selection', handleAccountSelection);
    };
  }, []);
  
  const handleAccountSelect = (account) => {
    window.dispatchEvent(new CustomEvent('livekit-account-selected', { 
      detail: account 
    }));
    setVisible(false);
  };
  
  if (!visible) return null;
  
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <Card className="w-full max-w-md p-4 bg-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium text-lg">Chọn tài khoản nhận tiền</h3>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setVisible(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="space-y-2 max-h-96 overflow-auto">
          {accounts.map((account, index) => (
            <Button
              key={index}
              variant="outline"
              className="w-full justify-start text-left h-auto py-3"
              onClick={() => handleAccountSelect(account)}
            >
              <div>
                <div className="font-medium">{account.receiver}</div>
                <div className="text-xs text-gray-500">STK: {account.receiver_account_number}</div>
              </div>
            </Button>
          ))}
        </div>
      </Card>
    </div>
  );
}
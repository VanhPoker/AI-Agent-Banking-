import Layout from "./Layout.jsx";

import Dashboard from "./Dashboard";
import AIChat from "./AIChat";
import Cards from "./Cards";
import Reports from "./Reports";
import Analytics from "./Analytics";
import Exchange from "./Exchange";
import History from "./History";
import Notifications from "./Notifications";
import Payment from "./Payment";
import Profile from "./Profile";
import QRPay from "./QRPay";
import Savings from "./Savings";
import Settings from "./Settings";
import Topup from "./Topup";
import Transfer from "./Transfer";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    Dashboard,
    AIChat,
    Cards,
    Reports,
    Analytics,
    Exchange,
    History,
    Notifications,
    Payment,
    Profile,
    QRPay,
    Savings,
    Settings,
    Topup,
    Transfer
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/Dashboard" element={<Dashboard />} />
                <Route path="/AIChat" element={<AIChat />} />
                <Route path="/Cards" element={<Cards />} />
                <Route path="/Reports" element={<Reports />} />
                <Route path="/Analytics" element={<Analytics />} />
                <Route path="/Exchange" element={<Exchange />} />
                <Route path="/History" element={<History />} />
                <Route path="/Notifications" element={<Notifications />} />
                <Route path="/Payment" element={<Payment />} />
                <Route path="/Profile" element={<Profile />} />
                <Route path="/QRPay" element={<QRPay />} />
                <Route path="/Savings" element={<Savings />} />
                <Route path="/Settings" element={<Settings />} />
                <Route path="/Topup" element={<Topup />} />
                <Route path="/Transfer" element={<Transfer />} />
                <Route path="*" element={<Dashboard />} />
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}
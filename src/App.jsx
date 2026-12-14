import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PoundSterling, FileText, TrendingUp, Plus, Users, CreditCard, Calendar, Search, Filter, Download, Settings, Menu, X, Send, AlertCircle, CheckCircle, RefreshCw, Globe, BarChart3 } from 'lucide-react';

const sampleInvoices = [
  { id: 1, customer: 'Acme Corp', invoiceNumber: 'INV-001', date: '2025-10-01', dueDate: '2025-10-31', amount: 5000, status: 'paid' },
  { id: 2, customer: 'TechStart Inc', invoiceNumber: 'INV-002', date: '2025-10-05', dueDate: '2025-11-05', amount: 3500, status: 'sent' },
  { id: 3, customer: 'Global Systems', invoiceNumber: 'INV-003', date: '2025-10-10', dueDate: '2025-11-10', amount: 7200, status: 'overdue' },
  { id: 4, customer: 'DataFlow Ltd', invoiceNumber: 'INV-004', date: '2025-10-12', dueDate: '2025-11-12', amount: 2800, status: 'draft' },
  { id: 5, customer: 'Acme Corp', invoiceNumber: 'INV-005', date: '2025-08-15', dueDate: '2025-09-15', amount: 4200, status: 'paid' },
  { id: 6, customer: 'Global Systems', invoiceNumber: 'INV-006', date: '2025-09-10', dueDate: '2025-10-10', amount: 6100, status: 'paid' },
];

const sampleExpenses = [
  { id: 1, vendor: 'Office Depot', date: '2025-10-01', amount: 450, category: 'Office Supplies', status: 'paid' },
  { id: 2, vendor: 'AWS', date: '2025-10-03', amount: 1200, category: 'Cloud Services', status: 'paid' },
  { id: 3, vendor: 'Adobe', date: '2025-10-05', amount: 600, category: 'Software', status: 'pending' },
  { id: 4, vendor: 'WeWork', date: '2025-10-07', amount: 2500, category: 'Rent', status: 'paid' },
  { id: 5, vendor: 'AWS', date: '2025-08-03', amount: 1100, category: 'Cloud Services', status: 'paid' },
  { id: 6, vendor: 'WeWork', date: '2025-09-07', amount: 2500, category: 'Rent', status: 'paid' },
];

const sampleVatObligations = [
  { periodKey: '25A2', start: '2025-07-01', end: '2025-09-30', due: '2025-11-07', status: 'O' },
];

const sampleVatReturns = [
  { id: 1, periodKey: '25A1', submitted: '2025-08-05', vatDue: 2500, vatReclaimed: 800, netVat: 1700, status: 'submitted' },
  { id: 2, periodKey: '24A4', submitted: '2025-05-10', vatDue: 3200, vatReclaimed: 1200, netVat: 2000, status: 'accepted' },
];

const monthlyRevenue = [
  { month: 'Apr', revenue: 12000, expenses: 8000 },
  { month: 'May', revenue: 15000, expenses: 9000 },
  { month: 'Jun', revenue: 18000, expenses: 10000 },
  { month: 'Jul', revenue: 16000, expenses: 9500 },
  { month: 'Aug', revenue: 20000, expenses: 11000 },
  { month: 'Sep', revenue: 22000, expenses: 12000 },
  { month: 'Oct', revenue: 18500, expenses: 10500 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
const fmt = (n) => '£' + Number(n).toLocaleString();
const today = () => new Date().toISOString().split('T')[0];

function NewInvoiceModal({ onClose, onCreate }) {
  const [customer, setCustomer] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    const amt = parseFloat(amount);
    if (!customer.trim() || isNaN(amt) || amt <= 0 || !dueDate) {
      setError('Please enter a customer, a positive amount and a due date.');
      return;
    }
    onCreate({ customer: customer.trim(), amount: amt, dueDate });
  };

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <h2>Create New Invoice</h2>
          <button onClick={onClose} style={styles.closeBtn}><X size={20} /></button>
        </div>
        <div style={styles.form}>
          <div style={styles.formGroup}>
            <label>Customer Name</label>
            <input type="text" value={customer} onChange={(e) => setCustomer(e.target.value)} style={styles.input} />
          </div>
          <div style={styles.formGroup}>
            <label>Amount (£)</label>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} step="0.01" min="0" style={styles.input} />
          </div>
          <div style={styles.formGroup}>
            <label>Due Date</label>
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} style={styles.input} />
          </div>
          {error && <p style={{ color: '#991b1b', fontSize: '0.875rem', margin: 0 }}>{error}</p>}
          <div style={styles.formActions}>
            <button type="button" onClick={onClose} style={styles.btnSecondary}>Cancel</button>
            <button type="button" onClick={handleSubmit} style={styles.btnPrimary}>Create Invoice</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function NewExpenseModal({ onClose, onCreate }) {
  const [vendor, setVendor] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Office Supplies');
  const [date, setDate] = useState(today());
  const [error, setError] = useState('');

  const handleSubmit = () => {
    const amt = parseFloat(amount);
    if (!vendor.trim() || isNaN(amt) || amt <= 0 || !date) {
      setError('Please enter a vendor, a positive amount and a date.');
      return;
    }
    onCreate({ vendor: vendor.trim(), amount: amt, category, date });
  };

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <h2>Record Expense</h2>
          <button onClick={onClose} style={styles.closeBtn}><X size={20} /></button>
        </div>
        <div style={styles.form}>
          <div style={styles.formGroup}>
            <label>Vendor</label>
            <input type="text" value={vendor} onChange={(e) => setVendor(e.target.value)} style={styles.input} />
          </div>
          <div style={styles.formGroup}>
            <label>Amount (£)</label>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} step="0.01" min="0" style={styles.input} />
          </div>
          <div style={styles.formGroup}>
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} style={styles.input}>
              <option>Office Supplies</option>
              <option>Cloud Services</option>
              <option>Software</option>
              <option>Rent</option>
              <option>Utilities</option>
              <option>Marketing</option>
            </select>
          </div>
          <div style={styles.formGroup}>
            <label>Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={styles.input} />
          </div>
          {error && <p style={{ color: '#991b1b', fontSize: '0.875rem', margin: 0 }}>{error}</p>}
          <div style={styles.formActions}>
            <button type="button" onClick={onClose} style={styles.btnSecondary}>Cancel</button>
            <button type="button" onClick={handleSubmit} style={styles.btnPrimary}>Record Expense</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AccountingApp() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showNewInvoice, setShowNewInvoice] = useState(false);
  const [showNewExpense, setShowNewExpense] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [invoices, setInvoices] = useState(sampleInvoices);
  const [expenses, setExpenses] = useState(sampleExpenses);
  const [hmrcConnected, setHmrcConnected] = useState(false);
  const [vatObligations, setVatObligations] = useState(sampleVatObligations);
  const [vatReturns, setVatReturns] = useState(sampleVatReturns);
  const [selectedObligation, setSelectedObligation] = useState(null);
  const [preparedVatReturn, setPreparedVatReturn] = useState(null);
  const [submittingVat, setSubmittingVat] = useState(false);
  const [vatSubmitStatus, setVatSubmitStatus] = useState(null);

  const stats = useMemo(() => {
    const totalRevenue = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.amount, 0);
    const totalExpenses = expenses.filter(e => e.status === 'paid').reduce((s, e) => s + e.amount, 0);
    const outstanding = invoices.filter(i => i.status === 'sent' || i.status === 'overdue').reduce((s, i) => s + i.amount, 0);
    return { totalRevenue, totalExpenses, outstanding, profit: totalRevenue - totalExpenses };
  }, [invoices, expenses]);

  const expensesByCategory = useMemo(() => {
    const categories = {};
    expenses.filter(e => e.status === 'paid').forEach(e => {
      categories[e.category] = (categories[e.category] || 0) + e.amount;
    });
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  const customers = useMemo(() => {
    const map = {};
    invoices.forEach(inv => {
      if (!map[inv.customer]) map[inv.customer] = { name: inv.customer, count: 0, total: 0 };
      map[inv.customer].count += 1;
      map[inv.customer].total += inv.amount;
    });
    return Object.values(map);
  }, [invoices]);

  const connectToHMRC = () => setHmrcConnected(true);

  const prepareVatReturn = (obligation) => {
    setVatSubmitStatus(null);
    setSelectedObligation(obligation);

    const periodInvoices = invoices.filter(inv => inv.date >= obligation.start && inv.date <= obligation.end && inv.status === 'paid');
    const periodExpenses = expenses.filter(exp => exp.date >= obligation.start && exp.date <= obligation.end && exp.status === 'paid');

    const vatDueSales = periodInvoices.reduce((s, inv) => s + inv.amount * 0.2, 0);
    const vatReclaimed = periodExpenses.reduce((s, exp) => s + exp.amount * 0.2, 0);
    const totalSales = periodInvoices.reduce((s, inv) => s + inv.amount, 0);
    const totalPurchases = periodExpenses.reduce((s, exp) => s + exp.amount, 0);
    const r = (n) => Math.round(n * 100) / 100;

    setPreparedVatReturn({
      periodKey: obligation.periodKey,
      vatDueSales: r(vatDueSales),
      vatDueAcquisitions: 0,
      totalVatDue: r(vatDueSales),
      vatReclaimedCurrPeriod: r(vatReclaimed),
      netVatDue: r(vatDueSales - vatReclaimed),
      totalValueSalesExVAT: Math.round(totalSales),
      totalValuePurchasesExVAT: Math.round(totalPurchases),
      totalValueGoodsSuppliedExVAT: 0,
      totalAcquisitionsExVAT: 0,
      finalised: true,
    });
  };

  const cancelVatReturn = () => {
    setPreparedVatReturn(null);
    setSelectedObligation(null);
  };

  const submitVatReturn = () => {
    setSubmittingVat(true);
    setTimeout(() => {
      const newReturn = {
        id: Date.now(),
        periodKey: preparedVatReturn.periodKey,
        submitted: today(),
        vatDue: preparedVatReturn.vatDueSales,
        vatReclaimed: preparedVatReturn.vatReclaimedCurrPeriod,
        netVat: preparedVatReturn.netVatDue,
        status: 'submitted',
      };
      setVatReturns(prev => [newReturn, ...prev]);
      setVatObligations(prev => prev.filter(o => o.periodKey !== preparedVatReturn.periodKey));
      setVatSubmitStatus({ success: true, message: `VAT return for ${preparedVatReturn.periodKey} submitted successfully! Reference: XM00261001${Date.now()}` });
      setSubmittingVat(false);
      setPreparedVatReturn(null);
      setSelectedObligation(null);
    }, 2000);
  };

  const handleCreateInvoice = ({ customer, amount, dueDate }) => {
    setInvoices(prev => {
      const n = prev.length + 1;
      return [...prev, { id: Date.now(), customer, invoiceNumber: `INV-${String(n).padStart(3, '0')}`, date: today(), dueDate, amount, status: 'draft' }];
    });
    setShowNewInvoice(false);
  };

  const handleCreateExpense = ({ vendor, amount, category, date }) => {
    setExpenses(prev => [...prev, { id: Date.now(), vendor, date, amount, category, status: 'pending' }]);
    setShowNewExpense(false);
  };

  const getStatusStyle = (status) => {
    const base = { padding: '0.25rem 0.75rem', borderRadius: '0.375rem', fontSize: '0.875rem', fontWeight: '600' };
    if (status === 'paid') return { ...base, background: '#d1fae5', color: '#065f46' };
    if (status === 'sent') return { ...base, background: '#dbeafe', color: '#1e40af' };
    if (status === 'overdue') return { ...base, background: '#fee2e2', color: '#991b1b' };
    if (status === 'pending') return { ...base, background: '#fef3c7', color: '#92400e' };
    return { ...base, background: '#f3f4f6', color: '#374151' };
  };

  const navItems = [
    { id: 'dashboard', icon: <TrendingUp size={20} />, label: 'Dashboard' },
    { id: 'invoices', icon: <FileText size={20} />, label: 'Invoices' },
    { id: 'expenses', icon: <CreditCard size={20} />, label: 'Expenses' },
    { id: 'reports', icon: <BarChart3 size={20} />, label: 'Reports' },
    { id: 'customers', icon: <Users size={20} />, label: 'Customers' },
    { id: 'hmrc', icon: <Globe size={20} />, label: 'HMRC Tax' },
  ];

  const statCards = [
    { label: 'Total Revenue', value: stats.totalRevenue, icon: <PoundSterling size={24} />, color: '#10b981', change: '+12.5%' },
    { label: 'Total Expenses', value: stats.totalExpenses, icon: <CreditCard size={24} />, color: '#ef4444', change: '+8.2%' },
    { label: 'Net Profit', value: stats.profit, icon: <TrendingUp size={24} />, color: '#3b82f6', change: '+15.3%' },
    { label: 'Outstanding', value: stats.outstanding, icon: <FileText size={24} />, color: '#f59e0b', change: `${invoices.filter(i => i.status === 'sent' || i.status === 'overdue').length} unpaid` },
  ];

  const vatBoxes = preparedVatReturn ? [
    ['Box 1: VAT due on sales', preparedVatReturn.vatDueSales.toFixed(2)],
    ['Box 2: VAT due on acquisitions', preparedVatReturn.vatDueAcquisitions.toFixed(2)],
    ['Box 3: Total VAT due', preparedVatReturn.totalVatDue.toFixed(2)],
    ['Box 4: VAT reclaimed', preparedVatReturn.vatReclaimedCurrPeriod.toFixed(2)],
  ] : [];
  const vatBoxesAfter = preparedVatReturn ? [
    ['Box 6: Total sales ex VAT', preparedVatReturn.totalValueSalesExVAT.toLocaleString()],
    ['Box 7: Total purchases ex VAT', preparedVatReturn.totalValuePurchasesExVAT.toLocaleString()],
    ['Box 8: Total goods supplied ex VAT', preparedVatReturn.totalValueGoodsSuppliedExVAT.toLocaleString()],
    ['Box 9: Total acquisitions ex VAT', preparedVatReturn.totalAcquisitionsExVAT.toLocaleString()],
  ] : [];

  return (
    <div style={styles.appContainer}>
      <div style={sidebarOpen ? styles.sidebar : styles.sidebarClosed}>
        <div style={styles.sidebarHeader}>
          {sidebarOpen && <h1 style={{ fontSize: '1.25rem', margin: 0 }}>💼 FinanceHub</h1>}
          <button style={styles.menuToggle} onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <nav style={styles.sidebarNav}>
          {navItems.map(item => (
            <button key={item.id} style={activeTab === item.id ? styles.navItemActive : styles.navItem} onClick={() => setActiveTab(item.id)}>
              {item.icon}
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>
      </div>

      <div style={sidebarOpen ? styles.mainContent : styles.mainContentExpanded}>
        <div style={styles.topBar}>
          <div style={styles.searchBar}>
            <Search size={20} color="#64748b" />
            <input type="text" placeholder="Search transactions, invoices, customers..." style={styles.searchInput} />
          </div>
          <div style={styles.topBarActions}>
            <button style={styles.iconBtn}><Calendar size={20} /></button>
            <button style={styles.iconBtn}><Settings size={20} /></button>
            <div style={styles.userAvatar}>JD</div>
          </div>
        </div>

        {activeTab === 'dashboard' && (
          <div style={styles.contentArea}>
            <div style={styles.pageHeader}>
              <h1 style={styles.pageTitle}>Dashboard</h1>
              <div style={styles.headerActions}>
                <button style={styles.btnPrimary} onClick={() => setShowNewInvoice(true)}><Plus size={18} /> New Invoice</button>
                <button style={styles.btnSecondary} onClick={() => setShowNewExpense(true)}><Plus size={18} /> New Expense</button>
              </div>
            </div>

            <div style={styles.statsGrid}>
              {statCards.map((stat, idx) => (
                <div key={idx} style={{ ...styles.statCard, borderLeft: `4px solid ${stat.color}` }}>
                  <div style={{ ...styles.statIcon, background: stat.color }}>{stat.icon}</div>
                  <div>
                    <p style={styles.statLabel}>{stat.label}</p>
                    <h2 style={styles.statValue}>{fmt(stat.value)}</h2>
                    <p style={styles.statChange}>{stat.change}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.chartsGrid}>
              <div style={styles.chartCard}>
                <h3 style={styles.chartTitle}>Revenue vs Expenses</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} />
                    <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div style={styles.chartCard}>
                <h3 style={styles.chartTitle}>Expenses by Category</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={expensesByCategory} cx="50%" cy="50%" labelLine={false} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} outerRadius={100} dataKey="value">
                      {expensesByCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div style={styles.recentActivity}>
              <h3 style={styles.sectionTitle}>Recent Invoices</h3>
              <div style={styles.activityList}>
                {invoices.slice(-5).reverse().map(invoice => (
                  <div key={invoice.id} style={styles.activityItem}>
                    <div style={{ ...styles.activityIcon, background: '#dbeafe', color: '#1e40af' }}><FileText size={20} /></div>
                    <div style={styles.activityDetails}>
                      <p style={styles.activityTitle}>{invoice.invoiceNumber} - {invoice.customer}</p>
                      <p style={styles.activityDate}>{invoice.date}</p>
                    </div>
                    <div style={styles.activityAmount}>{fmt(invoice.amount)}</div>
                    <span style={getStatusStyle(invoice.status)}>{invoice.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'invoices' && (
          <div style={styles.contentArea}>
            <div style={styles.pageHeader}>
              <h1 style={styles.pageTitle}>Invoices</h1>
              <div style={styles.headerActions}>
                <button style={styles.btnSecondary}><Filter size={18} /> Filter</button>
                <button style={styles.btnSecondary}><Download size={18} /> Export</button>
                <button style={styles.btnPrimary} onClick={() => setShowNewInvoice(true)}><Plus size={18} /> New Invoice</button>
              </div>
            </div>
            <div style={styles.tableContainer}>
              <table style={styles.dataTable}>
                <thead>
                  <tr>
                    {['Invoice #', 'Customer', 'Date', 'Due Date', 'Amount', 'Status', 'Actions'].map(h => <th key={h} style={styles.th}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {invoices.map(invoice => (
                    <tr key={invoice.id} style={styles.tr}>
                      <td style={styles.td}><strong>{invoice.invoiceNumber}</strong></td>
                      <td style={styles.td}>{invoice.customer}</td>
                      <td style={styles.td}>{invoice.date}</td>
                      <td style={styles.td}>{invoice.dueDate}</td>
                      <td style={styles.td}><strong>{fmt(invoice.amount)}</strong></td>
                      <td style={styles.td}><span style={getStatusStyle(invoice.status)}>{invoice.status}</span></td>
                      <td style={styles.td}>
                        <button style={styles.btnLink}>View</button>
                        <button style={styles.btnLink}>Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'expenses' && (
          <div style={styles.contentArea}>
            <div style={styles.pageHeader}>
              <h1 style={styles.pageTitle}>Expenses</h1>
              <div style={styles.headerActions}>
                <button style={styles.btnSecondary}><Filter size={18} /> Filter</button>
                <button style={styles.btnSecondary}><Download size={18} /> Export</button>
                <button style={styles.btnPrimary} onClick={() => setShowNewExpense(true)}><Plus size={18} /> New Expense</button>
              </div>
            </div>
            <div style={styles.tableContainer}>
              <table style={styles.dataTable}>
                <thead>
                  <tr>
                    {['Date', 'Vendor', 'Category', 'Amount', 'Status', 'Actions'].map(h => <th key={h} style={styles.th}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {expenses.map(expense => (
                    <tr key={expense.id} style={styles.tr}>
                      <td style={styles.td}>{expense.date}</td>
                      <td style={styles.td}>{expense.vendor}</td>
                      <td style={styles.td}>{expense.category}</td>
                      <td style={styles.td}><strong>{fmt(expense.amount)}</strong></td>
                      <td style={styles.td}><span style={getStatusStyle(expense.status)}>{expense.status}</span></td>
                      <td style={styles.td}>
                        <button style={styles.btnLink}>View</button>
                        <button style={styles.btnLink}>Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div style={styles.contentArea}>
            <div style={styles.pageHeader}>
              <h1 style={styles.pageTitle}>Financial Reports</h1>
              <div style={styles.headerActions}>
                <button style={styles.btnSecondary}><Download size={18} /> Export PDF</button>
              </div>
            </div>
            <div style={styles.reportsGrid}>
              <div style={styles.reportCard}>
                <h3 style={styles.reportTitle}>Profit & Loss Statement</h3>
                <div style={styles.reportSummary}>
                  <div style={styles.reportRow}><span>Total Revenue</span><span style={{ color: '#10b981', fontWeight: '600' }}>{fmt(stats.totalRevenue)}</span></div>
                  <div style={styles.reportRow}><span>Total Expenses</span><span style={{ color: '#ef4444', fontWeight: '600' }}>-{fmt(stats.totalExpenses)}</span></div>
                  <div style={{ ...styles.reportRow, ...styles.reportRowTotal }}><span>Net Income</span><span style={{ color: stats.profit > 0 ? '#10b981' : '#ef4444', fontWeight: '700' }}>{fmt(stats.profit)}</span></div>
                </div>
              </div>
              <div style={styles.reportCard}>
                <h3 style={styles.reportTitle}>Balance Sheet</h3>
                <div style={styles.reportSummary}>
                  <div style={styles.reportRow}><span>Assets</span><span style={{ fontWeight: '600' }}>{fmt(stats.totalRevenue + stats.outstanding)}</span></div>
                  <div style={styles.reportRow}><span>Liabilities</span><span style={{ fontWeight: '600' }}>{fmt(stats.totalExpenses)}</span></div>
                  <div style={{ ...styles.reportRow, ...styles.reportRowTotal }}><span>Equity</span><span style={{ fontWeight: '700' }}>{fmt(stats.profit)}</span></div>
                </div>
              </div>
            </div>
            <div style={styles.chartCard}>
              <h3 style={styles.chartTitle}>Monthly Revenue Trend</h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="revenue" fill="#10b981" name="Revenue" />
                  <Bar dataKey="expenses" fill="#ef4444" name="Expenses" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'customers' && (
          <div style={styles.contentArea}>
            <div style={styles.pageHeader}>
              <h1 style={styles.pageTitle}>Customers</h1>
              <div style={styles.headerActions}>
                <button style={styles.btnPrimary}><Plus size={18} /> New Customer</button>
              </div>
            </div>
            <div style={styles.customerGrid}>
              {customers.map(c => (
                <div key={c.name} style={styles.customerCard}>
                  <div style={styles.customerAvatar}>{c.name.substring(0, 2)}</div>
                  <h4 style={styles.customerName}>{c.name}</h4>
                  <p style={styles.customerStat}>{c.count} Invoice{c.count !== 1 ? 's' : ''}</p>
                  <p style={{ ...styles.customerStat, fontWeight: '700', color: '#1e293b' }}>{fmt(c.total)} Total</p>
                  <button style={styles.btnLink}>View Details</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'hmrc' && (
          <div style={styles.contentArea}>
            <div style={styles.pageHeader}>
              <div>
                <h1 style={styles.pageTitle}>🇬🇧 HMRC Tax Submissions</h1>
                <p style={{ color: '#64748b', marginTop: '0.5rem' }}>Making Tax Digital (MTD) for VAT</p>
              </div>
              {hmrcConnected && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: '#d1fae5', color: '#065f46', borderRadius: '0.5rem', fontSize: '0.875rem', fontWeight: '600' }}>
                  <CheckCircle size={16} /> Connected to HMRC
                </div>
              )}
            </div>

            {!hmrcConnected ? (
              <div style={styles.hmrcConnectCard}>
                <div style={styles.hmrcConnectIcon}>🔐</div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>Connect to HMRC</h2>
                <p style={{ color: '#64748b', marginBottom: '1.5rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
                  Authorize this application to submit VAT returns and tax information to HMRC on your behalf. This uses secure OAuth 2.0 authentication. (Demo: connection is simulated.)
                </p>
                <div style={styles.hmrcFeatures}>
                  {['Submit VAT Returns', 'View Obligations', 'Retrieve Past Returns', 'Bank-level Security'].map(f => (
                    <div key={f} style={styles.hmrcFeature}>
                      <CheckCircle size={20} color="#10b981" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
                <button style={{ ...styles.btnPrimary, fontSize: '1rem', padding: '1rem 2rem' }} onClick={connectToHMRC}>
                  <Globe size={20} /> Connect to HMRC
                </button>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '1rem' }}>
                  In production you'd be redirected to HMRC's secure login page
                </p>
              </div>
            ) : (
              <>
                {vatSubmitStatus && (
                  <div style={{ padding: '1rem', borderRadius: '0.5rem', marginBottom: '1.5rem', background: vatSubmitStatus.success ? '#d1fae5' : '#fee2e2', color: vatSubmitStatus.success ? '#065f46' : '#991b1b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {vatSubmitStatus.success ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                    {vatSubmitStatus.message}
                  </div>
                )}

                <div style={styles.card}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '700', margin: 0 }}>VAT Obligations</h2>
                    <button style={{ ...styles.btnSecondary, padding: '0.5rem 1rem' }}>
                      <RefreshCw size={16} /> Refresh
                    </button>
                  </div>

                  {vatObligations.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                      <CheckCircle size={48} color="#10b981" style={{ margin: '0 auto 1rem', display: 'block' }} />
                      <p style={{ fontSize: '1.125rem', fontWeight: '600' }}>All caught up!</p>
                      <p>No open VAT obligations at this time.</p>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {vatObligations.map(obl => (
                        <div key={obl.periodKey} style={styles.obligationCard}>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                              <span style={{ ...styles.badge, background: '#fef3c7', color: '#92400e' }}>Period: {obl.periodKey}</span>
                              <span style={{ fontSize: '0.875rem', color: '#64748b' }}>{obl.start} to {obl.end}</span>
                            </div>
                            <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>
                              <strong>Due Date:</strong> {obl.due}
                            </p>
                          </div>
                          <button style={styles.btnPrimary} onClick={() => prepareVatReturn(obl)}>
                            <FileText size={18} /> Prepare Return
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {preparedVatReturn && selectedObligation && (
                  <div style={{ ...styles.card, background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', border: '2px solid #3b82f6' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                      <div>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem', marginTop: 0 }}>VAT Return Summary</h2>
                        <p style={{ color: '#64748b', margin: 0 }}>Period: {selectedObligation.periodKey}</p>
                      </div>
                      <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }} onClick={cancelVatReturn}>
                        <X size={24} />
                      </button>
                    </div>

                    <div style={styles.vatBoxGrid}>
                      {vatBoxes.map(([label, val]) => (
                        <div key={label} style={styles.vatBox}>
                          <p style={styles.vatBoxLabel}>{label}</p>
                          <p style={styles.vatBoxValue}>£{val}</p>
                        </div>
                      ))}
                      <div style={{ ...styles.vatBox, background: preparedVatReturn.netVatDue > 0 ? '#fee2e2' : '#d1fae5' }}>
                        <p style={styles.vatBoxLabel}>Box 5: Net VAT due</p>
                        <p style={{ ...styles.vatBoxValue, color: preparedVatReturn.netVatDue > 0 ? '#991b1b' : '#065f46', fontSize: '1.75rem' }}>
                          £{preparedVatReturn.netVatDue.toFixed(2)}
                        </p>
                      </div>
                      {vatBoxesAfter.map(([label, val]) => (
                        <div key={label} style={styles.vatBox}>
                          <p style={styles.vatBoxLabel}>{label}</p>
                          <p style={styles.vatBoxValue}>£{val}</p>
                        </div>
                      ))}
                    </div>

                    <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                      <button style={{ ...styles.btnPrimary, flex: 1, justifyContent: 'center', opacity: submittingVat ? 0.7 : 1 }} onClick={submitVatReturn} disabled={submittingVat}>
                        <Send size={18} />
                        {submittingVat ? 'Submitting to HMRC...' : 'Submit to HMRC'}
                      </button>
                      <button style={styles.btnSecondary} onClick={cancelVatReturn} disabled={submittingVat}>Cancel</button>
                    </div>

                    <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#fef3c7', borderRadius: '0.375rem', fontSize: '0.875rem', color: '#92400e' }}>
                      <strong>⚠️ Important:</strong> By submitting, you confirm the information is correct and complete.
                    </div>
                  </div>
                )}

                <div style={styles.card}>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem', marginTop: 0 }}>Submitted Returns</h2>
                  <div style={styles.tableContainer}>
                    <table style={styles.dataTable}>
                      <thead>
                        <tr>
                          {['Period', 'Submitted', 'VAT Due', 'VAT Reclaimed', 'Net VAT', 'Status', 'Actions'].map(h => <th key={h} style={styles.th}>{h}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {vatReturns.map(ret => (
                          <tr key={ret.id} style={styles.tr}>
                            <td style={styles.td}><strong>{ret.periodKey}</strong></td>
                            <td style={styles.td}>{ret.submitted}</td>
                            <td style={styles.td}>£{ret.vatDue.toFixed(2)}</td>
                            <td style={styles.td}>£{ret.vatReclaimed.toFixed(2)}</td>
                            <td style={styles.td}><strong>£{ret.netVat.toFixed(2)}</strong></td>
                            <td style={styles.td}>
                              <span style={ret.status === 'accepted' ? { ...styles.badge, background: '#d1fae5', color: '#065f46' } : { ...styles.badge, background: '#dbeafe', color: '#1e40af' }}>
                                {ret.status}
                              </span>
                            </td>
                            <td style={styles.td}>
                              <button style={styles.btnLink}>View</button>
                              <button style={styles.btnLink}>Download</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div style={{ ...styles.card, background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)' }}>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '1rem', marginTop: 0 }}>📚 Need Help?</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                    <div>
                      <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>HMRC Helpline</p>
                      <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>0300 200 3700</p>
                    </div>
                    <div>
                      <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>VAT Guidance</p>
                      <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>gov.uk/vat</p>
                    </div>
                    <div>
                      <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Making Tax Digital</p>
                      <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>gov.uk/making-tax-digital</p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {showNewInvoice && <NewInvoiceModal onClose={() => setShowNewInvoice(false)} onCreate={handleCreateInvoice} />}
      {showNewExpense && <NewExpenseModal onClose={() => setShowNewExpense(false)} onCreate={handleCreateExpense} />}
    </div>
  );
}

const styles = {
  appContainer: { display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' },
  sidebar: { width: '260px', background: 'linear-gradient(180deg, #1e40af 0%, #1e3a8a 100%)', color: 'white', position: 'fixed', height: '100vh', overflowY: 'auto', transition: 'width 0.3s', zIndex: 20 },
  sidebarClosed: { width: '70px', background: 'linear-gradient(180deg, #1e40af 0%, #1e3a8a 100%)', color: 'white', position: 'fixed', height: '100vh', overflowY: 'auto', transition: 'width 0.3s', zIndex: 20 },
  sidebarHeader: { padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)' },
  menuToggle: { background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '0.5rem' },
  sidebarNav: { padding: '1rem 0' },
  navItem: { width: '100%', display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.5rem', background: 'none', border: 'none', borderLeft: '3px solid transparent', color: 'rgba(255,255,255,0.8)', cursor: 'pointer', textAlign: 'left', fontSize: '0.95rem' },
  navItemActive: { width: '100%', display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.5rem', background: 'rgba(255,255,255,0.15)', border: 'none', borderLeft: '3px solid white', color: 'white', cursor: 'pointer', textAlign: 'left', fontSize: '0.95rem' },
  mainContent: { marginLeft: '260px', flex: 1, minWidth: 0, transition: 'margin-left 0.3s' },
  mainContentExpanded: { marginLeft: '70px', flex: 1, minWidth: 0, transition: 'margin-left 0.3s' },
  topBar: { background: 'white', padding: '1rem 2rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10 },
  searchBar: { display: 'flex', alignItems: 'center', gap: '0.75rem', background: '#f8fafc', padding: '0.75rem 1rem', borderRadius: '0.5rem', flex: 1, maxWidth: '500px' },
  searchInput: { border: 'none', background: 'none', flex: 1, outline: 'none', fontSize: '0.95rem' },
  topBarActions: { display: 'flex', alignItems: 'center', gap: '1rem' },
  iconBtn: { background: 'none', border: 'none', padding: '0.5rem', cursor: 'pointer', color: '#64748b' },
  userAvatar: { width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '600', fontSize: '0.9rem' },
  contentArea: { padding: '2rem' },
  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' },
  pageTitle: { fontSize: '2rem', fontWeight: '700', color: '#1e293b', margin: 0 },
  headerActions: { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
  btnPrimary: { display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: '600', cursor: 'pointer', border: 'none', fontSize: '0.95rem', background: '#1e40af', color: 'white' },
  btnSecondary: { display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: '600', cursor: 'pointer', border: '1px solid #e2e8f0', fontSize: '0.95rem', background: 'white', color: '#1e293b' },
  btnLink: { background: 'none', border: 'none', color: '#1e40af', cursor: 'pointer', fontSize: '0.875rem', fontWeight: '600', padding: '0.25rem 0.5rem', marginRight: '0.5rem' },
  card: { background: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '1.5rem' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' },
  statCard: { background: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', display: 'flex', gap: '1rem', alignItems: 'center' },
  statIcon: { width: '50px', height: '50px', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', flexShrink: 0 },
  statLabel: { fontSize: '0.875rem', color: '#64748b', margin: '0 0 0.5rem' },
  statValue: { fontSize: '1.875rem', fontWeight: '700', color: '#1e293b', margin: 0 },
  statChange: { fontSize: '0.875rem', color: '#64748b', margin: '0.25rem 0 0' },
  chartsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem', marginBottom: '2rem' },
  chartCard: { background: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  chartTitle: { fontSize: '1.125rem', fontWeight: '700', color: '#1e293b', marginTop: 0, marginBottom: '1rem' },
  recentActivity: { background: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  sectionTitle: { fontSize: '1.125rem', fontWeight: '700', color: '#1e293b', marginTop: 0, marginBottom: '1rem' },
  activityList: { display: 'flex', flexDirection: 'column', gap: '0.75rem' },
  activityItem: { display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '0.5rem' },
  activityIcon: { width: '40px', height: '40px', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  activityDetails: { flex: 1 },
  activityTitle: { fontWeight: '600', color: '#1e293b', margin: 0, marginBottom: '0.25rem' },
  activityDate: { fontSize: '0.875rem', color: '#64748b', margin: 0 },
  activityAmount: { fontSize: '1.125rem', fontWeight: '700', color: '#1e293b' },
  tableContainer: { background: 'white', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'auto' },
  dataTable: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '1rem', textAlign: 'left', borderBottom: '2px solid #e2e8f0', fontSize: '0.875rem', fontWeight: '600', color: '#64748b', background: '#f8fafc' },
  tr: { borderBottom: '1px solid #e2e8f0' },
  td: { padding: '1rem', fontSize: '0.95rem', color: '#1e293b' },
  reportsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' },
  reportCard: { background: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  reportTitle: { fontSize: '1.125rem', fontWeight: '700', color: '#1e293b', marginTop: 0, marginBottom: '1rem' },
  reportSummary: { display: 'flex', flexDirection: 'column', gap: '0.75rem' },
  reportRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: '#f8fafc', borderRadius: '0.375rem' },
  reportRowTotal: { borderTop: '2px solid #e2e8f0', marginTop: '0.5rem', paddingTop: '1rem', fontSize: '1.125rem' },
  customerGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' },
  customerCard: { background: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', textAlign: 'center' },
  customerAvatar: { width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '700', fontSize: '1.25rem', margin: '0 auto 1rem' },
  customerName: { fontSize: '1.125rem', fontWeight: '700', color: '#1e293b', margin: '0 0 0.5rem' },
  customerStat: { fontSize: '0.875rem', color: '#64748b', margin: '0 0 0.25rem' },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modalContent: { background: 'white', borderRadius: '0.75rem', padding: '2rem', maxWidth: '500px', width: '90%', maxHeight: '90vh', overflowY: 'auto' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  closeBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', color: '#64748b' },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  formGroup: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  input: { padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem', fontSize: '0.95rem', outline: 'none' },
  formActions: { display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' },
  hmrcConnectCard: { background: 'white', padding: '3rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', textAlign: 'center', maxWidth: '800px', margin: '0 auto' },
  hmrcConnectIcon: { fontSize: '4rem', marginBottom: '1rem' },
  hmrcFeatures: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem', textAlign: 'left' },
  hmrcFeature: { display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: '#f8fafc', borderRadius: '0.5rem', fontSize: '0.95rem' },
  obligationCard: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem', background: '#f8fafc', borderRadius: '0.5rem', border: '1px solid #e2e8f0' },
  badge: { padding: '0.25rem 0.75rem', borderRadius: '0.375rem', fontSize: '0.75rem', fontWeight: '600', display: 'inline-block' },
  vatBoxGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' },
  vatBox: { padding: '1rem', background: 'white', borderRadius: '0.5rem', border: '1px solid #e2e8f0' },
  vatBoxLabel: { fontSize: '0.875rem', color: '#64748b', margin: '0 0 0.5rem' },
  vatBoxValue: { fontSize: '1.5rem', fontWeight: '700', color: '#1e293b', margin: 0 },
};

export default AccountingApp;
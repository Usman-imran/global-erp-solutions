import { Calculator, Users, ShoppingCart, Package, Factory, UserCheck } from 'lucide-react';

export const CORE_MODULES = [
  {
    id: 'sales-crm',
    title: 'Odoo Sales & CRM',
    description: 'Track leads, optimize pipelines, and deliver exceptional customer experiences with integrated data.',
    icon: Users,
    color: 'bg-blue-500/10 text-blue-500',
    border: 'border-blue-500/20',
    detailedFeatures: [
      'Pipeline management',
      'Lead scoring',
      'Email integration',
      'Quotation generation',
      'Customer history'
    ]
  },
  {
    id: 'accounting',
    title: 'Odoo Accounting',
    description: 'Real-time financial visibility, automated billing, and comprehensive reporting to drive your decisions.',
    icon: Calculator,
    color: 'bg-purple-500/10 text-purple-500',
    border: 'border-purple-500/20',
    detailedFeatures: [
      'General Ledger',
      'Accounts Payable/Receivable',
      'Bank Reconciliation',
      'Asset management',
      'Financial audits'
    ]
  },
  {
    id: 'inventory',
    title: 'Odoo Inventory',
    description: 'End-to-end stock visibility with smart reordering, multi-warehouse tracking, and valuation.',
    icon: Package,
    color: 'bg-emerald-500/10 text-emerald-500',
    border: 'border-emerald-500/20',
    detailedFeatures: [
      'Batch & Serial tracking',
      'Stock valuation (FIFO/LIFO)',
      'Low stock alerts',
      'Barcode integration',
      'Internal transfers'
    ]
  },
  {
    id: 'purchase',
    title: 'Odoo Purchase',
    description: 'Automate POs, manage vendor lifecycles, and analyze spend to ensure optimal cost savings.',
    icon: ShoppingCart,
    color: 'bg-orange-500/10 text-orange-500',
    border: 'border-orange-500/20',
    detailedFeatures: [
      'Vendor price comparison',
      'Auto-reordering',
      'Goods Receipt Note (GRN)',
      'Purchase requisitions',
      'Landing cost calculation'
    ]
  },
  {
    id: 'manufacturing',
    title: 'Odoo MRP',
    description: 'Plan production, manage bill of materials, and track costs dynamically across the entire shop floor.',
    icon: Factory,
    color: 'bg-rose-500/10 text-rose-500',
    border: 'border-rose-500/20',
    detailedFeatures: [
      'Work Orders',
      'Bill of Materials (BOM)',
      'Production scheduling',
      'Scrap management',
      'Capacity planning'
    ]
  },
  {
    id: 'hr-payroll',
    title: 'Odoo HR & Payroll',
    description: 'Manage your global workforce seamlessly from onboarding and payroll to advanced performance analytics.',
    icon: UserCheck,
    color: 'bg-cyan-500/10 text-cyan-500',
    border: 'border-cyan-500/20',
    detailedFeatures: [
      'Employee profiles',
      'Attendance (Bio-metric sync)',
      'Leave management',
      'Salary slips generation',
      'Tax deductions (PF/EOBI)'
    ]
  }
];

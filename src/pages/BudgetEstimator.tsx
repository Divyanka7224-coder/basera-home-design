import { useState } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { useNavigate } from 'react-router-dom';
import { DollarSign, IndianRupee, TrendingUp, ArrowRight } from 'lucide-react';
import { generateBudgetItems } from '../lib/designGenerator';

const TIER_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  low: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  medium: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  premium: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
};

const TIER_LABELS: Record<string, string> = {
  low: 'Economy',
  medium: 'Standard',
  premium: 'Premium',
};

const CATEGORY_COLORS: Record<string, string> = {
  'Civil Work': 'from-blue-500 to-blue-600',
  'Interior': 'from-violet-500 to-violet-600',
  'Furniture': 'from-amber-500 to-amber-600',
  'Electrical & Plumbing': 'from-teal-500 to-teal-600',
  'Renovation': 'from-rose-500 to-rose-600',
};

function formatINR(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
  return `₹${amount.toLocaleString('en-IN')}`;
}

function formatINRShort(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function BudgetEstimator() {
  const navigate = useNavigate();
  const { currentDesign } = useDesign();
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  if (!currentDesign) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-4">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
          <DollarSign className="w-8 h-8 text-slate-400" />
        </div>
        <h2 className="text-xl font-extrabold text-slate-900 mb-2">No Design Selected</h2>
        <p className="text-slate-500 text-center mb-6 max-w-md">
          Create a design first to view the detailed budget estimation for your space.
        </p>
        <button
          onClick={() => navigate('/new')}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white font-medium hover:shadow-lg transition-all"
        >
          Create New Design
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const budgetItems = generateBudgetItems(currentDesign);
  const totalBudget = budgetItems.reduce((sum, item) => sum + item.totalPrice, 0);

  const categories = [...new Set(budgetItems.map((item) => item.category))];
  const categoryTotals: Record<string, number> = {};
  for (const item of budgetItems) {
    categoryTotals[item.category] = (categoryTotals[item.category] || 0) + item.totalPrice;
  }

  const ecoItems = budgetItems.filter((item) => item.isEcoFriendly);
  const ecoTotal = ecoItems.reduce((sum, item) => sum + item.totalPrice, 0);

  const tierStyle = TIER_COLORS[currentDesign.budgetTier] || TIER_COLORS.medium;

  const handleExport = () => {
    const lines: string[] = [];
    lines.push('BUDGET ESTIMATION REPORT');
    lines.push('='.repeat(50));
    lines.push(`Design: ${currentDesign.name}`);
    lines.push(`Space Type: ${currentDesign.spaceType}`);
    lines.push(`Style: ${currentDesign.style}`);
    lines.push(`Area: ${currentDesign.area} sq ft`);
    lines.push(`Budget Tier: ${TIER_LABELS[currentDesign.budgetTier]}`);
    lines.push(`Eco-Friendly: ${currentDesign.sustainabilityMode ? 'Yes' : 'No'}`);
    lines.push('');
    lines.push(`TOTAL ESTIMATE: ${formatINR(totalBudget)}`);
    lines.push('');
    lines.push('-'.repeat(50));

    for (const category of categories) {
      lines.push('');
      lines.push(`${category.toUpperCase()} - ${formatINR(categoryTotals[category])}`);
      lines.push('-'.repeat(40));
      const catItems = budgetItems.filter((i) => i.category === category);
      for (const item of catItems) {
        lines.push(
          `  ${item.itemName.padEnd(30)} Qty: ${item.quantity}  Unit: ${formatINRShort(item.unitPrice)}  Total: ${formatINR(item.totalPrice)}${item.isEcoFriendly ? ' [Eco]' : ''}`
        );
      }
    }

    if (ecoItems.length > 0) {
      lines.push('');
      lines.push(`ECO-FRIENDLY ITEMS TOTAL: ${formatINR(ecoTotal)}`);
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `budget-${currentDesign.name.replace(/\s+/g, '-').toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-4 lg:p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900">Budget Estimator</h1>
          <p className="text-slate-500 mt-1">
            Detailed cost breakdown for {currentDesign.name}
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:shadow-sm transition-all"
          >
            <DollarSign className="w-4 h-4" />
            Export
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:shadow-sm transition-all"
          >
            <TrendingUp className="w-4 h-4" />
            Print
          </button>
          <button
            onClick={() => navigate('/editor')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-teal-500 to-blue-600 text-white hover:shadow-lg transition-all"
          >
            Open Editor
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Total Budget Card */}
      <div className="relative rounded-2xl overflow-hidden mb-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 shadow-xl">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-400 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="relative p-8 lg:p-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <IndianRupee className="w-5 h-5 text-teal-400" />
            </div>
            <span className="text-slate-300 text-sm font-medium uppercase tracking-wider">Total Estimated Budget</span>
          </div>
          <div className="text-4xl lg:text-5xl font-bold text-white tracking-tight mt-3">
            {formatINR(totalBudget)}
          </div>
          <div className="flex flex-wrap items-center gap-4 mt-5">
            <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${tierStyle.bg} ${tierStyle.text} ${tierStyle.border} border`}>
              {TIER_LABELS[currentDesign.budgetTier]} Tier
            </span>
            <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-700 text-slate-300 border border-slate-600 capitalize">
              {currentDesign.style}
            </span>
            <span className="text-slate-400 text-sm">
              {currentDesign.area} sq ft
            </span>
            {currentDesign.sustainabilityMode && (
              <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Eco-Friendly
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Budget Breakdown by Category */}
      <div className="mb-8">
        <h2 className="text-lg font-extrabold text-slate-900 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-teal-600" />
          Category Breakdown
        </h2>
        <div className="space-y-4">
          {categories.map((category) => {
            const total = categoryTotals[category];
            const percentage = totalBudget > 0 ? (total / totalBudget) * 100 : 0;
            const gradient = CATEGORY_COLORS[category] || 'from-slate-500 to-slate-600';
            const isExpanded = expandedCategory === category;
            const categoryItems = budgetItems.filter((i) => i.category === category);

            return (
              <div
                key={category}
                className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setExpandedCategory(isExpanded ? null : category)}
                  className="w-full text-left p-4 flex items-center gap-4 hover:bg-slate-50/50 transition-colors"
                >
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${gradient}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-semibold text-slate-800">{category}</span>
                      <span className="text-sm font-extrabold text-slate-900">{formatINR(total)}</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${gradient} transition-all duration-500`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs text-slate-400">{categoryItems.length} item{categoryItems.length !== 1 ? 's' : ''}</span>
                      <span className="text-xs text-slate-400">{percentage.toFixed(1)}%</span>
                    </div>
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-100 bg-slate-50/50">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-xs text-slate-400 uppercase tracking-wider">
                          <th className="text-left px-4 py-2 font-medium">Item</th>
                          <th className="text-right px-4 py-2 font-medium">Qty</th>
                          <th className="text-right px-4 py-2 font-medium">Unit Price</th>
                          <th className="text-right px-4 py-2 font-medium">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {categoryItems.map((item) => (
                          <tr key={item.id} className="border-t border-slate-100/80">
                            <td className="px-4 py-2.5 text-slate-700 font-medium">
                              <div className="flex items-center gap-2">
                                {item.itemName}
                                {item.isEcoFriendly && (
                                  <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-200">
                                    ECO
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-2.5 text-right text-slate-600">{item.quantity}</td>
                            <td className="px-4 py-2.5 text-right text-slate-600">{formatINRShort(item.unitPrice)}</td>
                            <td className="px-4 py-2.5 text-right font-semibold text-slate-800">{formatINR(item.totalPrice)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Eco-Friendly Items Summary */}
      {ecoItems.length > 0 && (
        <div className="mb-8 bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-emerald-900">Eco-Friendly Items</h2>
            <span className="ml-auto text-sm font-semibold text-emerald-700">
              {formatINR(ecoTotal)} ({((ecoTotal / totalBudget) * 100).toFixed(1)}% of total)
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ecoItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg border border-emerald-100 p-3 flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-800 truncate">{item.itemName}</p>
                  <p className="text-xs text-slate-400">{item.category}</p>
                </div>
                <span className="text-sm font-semibold text-emerald-700 flex-shrink-0">
                  {formatINRShort(item.totalPrice)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detailed Item List */}
      <div className="mb-8">
        <h2 className="text-lg font-extrabold text-slate-900 mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-teal-600" />
          Detailed Item List
        </h2>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 text-xs text-slate-400 uppercase tracking-wider">
                  <th className="text-left px-4 py-3 font-medium">Category</th>
                  <th className="text-left px-4 py-3 font-medium">Item</th>
                  <th className="text-right px-4 py-3 font-medium">Qty</th>
                  <th className="text-right px-4 py-3 font-medium">Unit Price</th>
                  <th className="text-right px-4 py-3 font-medium">Total</th>
                </tr>
              </thead>
              <tbody>
                {budgetItems.map((item, index) => (
                  <tr
                    key={item.id}
                    className={`border-t border-slate-100 hover:bg-slate-50/50 transition-colors ${
                      item.isEcoFriendly ? 'bg-emerald-50/30' : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${
                        CATEGORY_COLORS[item.category]
                          ? 'bg-slate-100 text-slate-600'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {item.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-700 font-medium">
                      <div className="flex items-center gap-2">
                        {item.itemName}
                        {item.isEcoFriendly && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-200">
                            ECO
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right text-slate-600">{item.quantity}</td>
                    <td className="px-4 py-3 text-right text-slate-600">{formatINRShort(item.unitPrice)}</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-800">{formatINR(item.totalPrice)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-50 border-t-2 border-slate-200">
                  <td colSpan={4} className="px-4 py-3 text-right text-sm font-extrabold text-slate-900">
                    Grand Total
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-bold text-teal-600">
                    {formatINR(totalBudget)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      {/* Cost Per Sq Ft Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-400 uppercase tracking-wider font-medium mb-1">Cost per Sq Ft</p>
          <p className="text-2xl font-extrabold text-slate-900">
            {formatINR(Math.round(totalBudget / currentDesign.area))}
          </p>
          <p className="text-xs text-slate-400 mt-1">per sq ft</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-400 uppercase tracking-wider font-medium mb-1">Total Items</p>
          <p className="text-2xl font-extrabold text-slate-900">{budgetItems.length}</p>
          <p className="text-xs text-slate-400 mt-1">line items</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-400 uppercase tracking-wider font-medium mb-1">Largest Category</p>
          <p className="text-2xl font-extrabold text-slate-900">
            {categories.reduce((a, b) => categoryTotals[a] >= categoryTotals[b] ? a : b, categories[0])}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            {formatINR(Math.max(...Object.values(categoryTotals)))}
          </p>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
        <p className="text-xs text-slate-400">
          Estimates are approximate and may vary based on location, materials, and labor availability.
        </p>
        <button
          onClick={() => navigate('/editor')}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white font-medium hover:shadow-lg transition-all"
        >
          Continue to Editor
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Translations } from '../types';
import { BarChart3, TrendingUp, DollarSign, Eye, MousePointer, Target, RotateCcw } from 'lucide-react';

interface DashboardWidgetProps {
  t: Translations;
  isRtl: boolean;
}

export default function DashboardWidget({ t, isRtl }: DashboardWidgetProps) {
  // Baseline defaults
  const defaults = {
    spend: 1000,
    impressions: 50000,
    clicks: 1200,
    conversions: 150,
    revenue: 2800,
  };

  const [spend, setSpend] = useState(defaults.spend);
  const [impressions, setImpressions] = useState(defaults.impressions);
  const [clicks, setClicks] = useState(defaults.clicks);
  const [conversions, setConversions] = useState(defaults.conversions);
  const [revenue, setRevenue] = useState(defaults.revenue);

  // Safeguard values
  const currentClicks = Math.min(clicks, impressions);
  const currentConversions = Math.min(conversions, currentClicks);

  // Calculations
  const ctr = impressions > 0 ? (currentClicks / impressions) * 100 : 0;
  const cpc = currentClicks > 0 ? spend / currentClicks : 0;
  const roi = spend > 0 ? ((revenue - spend) / spend) * 100 : 0;
  const cpa = currentConversions > 0 ? spend / currentConversions : 0;
  const cpm = impressions > 0 ? (spend / impressions) * 1000 : 0;

  const handleReset = () => {
    setSpend(defaults.spend);
    setImpressions(defaults.impressions);
    setClicks(defaults.clicks);
    setConversions(defaults.conversions);
    setRevenue(defaults.revenue);
  };

  const formatNum = (val: number) => {
    return new Intl.NumberFormat().format(val);
  };

  return (
    <section id="analytics-demo" className="py-16 md:py-24 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900 scroll-mt-12 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 mb-4 shadow-xxs">
            <BarChart3 className="h-3.5 w-3.5" />
            Live Analyst Interactive Widget
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t.dashboardTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-500 dark:text-slate-450 font-medium">
            {t.dashboardSubheading}
          </p>
          <div className="mt-4 h-1.5 w-16 bg-indigo-600 rounded-full mx-auto"></div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          
          {/* Sliders Configuration Column */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 md:p-8 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-850 pb-4 mb-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isRtl ? 'تعديل مدخلات الحملة' : 'Configure Campaign Inputs'}
              </h3>
              <button
                onClick={handleReset}
                id="reset-dashboard-btn"
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-850 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t.dashboardReset}</span>
              </button>
            </div>

            <div className="space-y-6">
              {/* Ad Spend */}
              <div>
                <div className="flex justify-between text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                    {t.dashboardSpend}
                  </span>
                  <span className="font-mono text-indigo-600 dark:text-indigo-400">${formatNum(spend)}</span>
                </div>
                <input
                  type="range"
                  id="spend-range"
                  min="100"
                  max="10000"
                  step="100"
                  value={spend}
                  onChange={(e) => setSpend(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between text-xxs text-slate-400 dark:text-slate-500 mt-1">
                  <span>$100</span>
                  <span>$10,000</span>
                </div>
              </div>

              {/* Impressions */}
              <div>
                <div className="flex justify-between text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                    {t.dashboardImpressions}
                  </span>
                  <span className="font-mono text-indigo-600 dark:text-indigo-400">{formatNum(impressions)}</span>
                </div>
                <input
                  type="range"
                  id="impressions-range"
                  min="5000"
                  max="500000"
                  step="5000"
                  value={impressions}
                  onChange={(e) => setImpressions(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between text-xxs text-slate-400 dark:text-slate-500 mt-1">
                  <span>5K</span>
                  <span>500K</span>
                </div>
              </div>

              {/* Clicks */}
              <div>
                <div className="flex justify-between text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  <span className="flex items-center gap-1">
                    <MousePointer className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                    {t.dashboardClicks}
                  </span>
                  <span className="font-mono text-indigo-600 dark:text-indigo-400">{formatNum(currentClicks)}</span>
                </div>
                <input
                  type="range"
                  id="clicks-range"
                  min="100"
                  max="20000"
                  step="100"
                  value={clicks}
                  onChange={(e) => setClicks(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between text-xxs text-slate-400 dark:text-slate-500 mt-1">
                  <span>100</span>
                  <span>20,000</span>
                </div>
              </div>

              {/* Conversions */}
              <div>
                <div className="flex justify-between text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  <span className="flex items-center gap-1">
                    <Target className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                    {t.dashboardConversions}
                  </span>
                  <span className="font-mono text-indigo-600 dark:text-indigo-400">{formatNum(currentConversions)}</span>
                </div>
                <input
                  type="range"
                  id="conversions-range"
                  min="5"
                  max="2000"
                  step="5"
                  value={conversions}
                  onChange={(e) => setConversions(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between text-xxs text-slate-400 dark:text-slate-500 mt-1">
                  <span>5</span>
                  <span>2,000</span>
                </div>
              </div>

              {/* Revenue */}
              <div>
                <div className="flex justify-between text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4 text-emerald-500" />
                    {t.dashboardRevenue}
                  </span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">${formatNum(revenue)}</span>
                </div>
                <input
                  type="range"
                  id="revenue-range"
                  min="100"
                  max="30000"
                  step="100"
                  value={revenue}
                  onChange={(e) => setRevenue(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-xxs text-slate-400 dark:text-slate-500 mt-1">
                  <span>$100</span>
                  <span>$30,000</span>
                </div>
              </div>
            </div>

          </div>

          {/* Results Visual Panel Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* KPI Performance grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* CTR Card */}
              <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs text-start relative overflow-hidden group">
                <div className="absolute top-0 left-0 h-1.5 w-full bg-blue-500"></div>
                <span className="text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">CTR</span>
                <span className="text-2xl font-black text-slate-900 dark:text-white font-mono block mt-2">
                  {ctr.toFixed(2)}%
                </span>
                <span className="text-xxs text-slate-400 dark:text-slate-500 font-mono block mt-3 leading-relaxed">
                  {t.dashboardFormulaCtr}
                </span>
              </div>

              {/* CPC Card */}
              <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs text-start relative overflow-hidden group">
                <div className="absolute top-0 left-0 h-1.5 w-full bg-indigo-600"></div>
                <span className="text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">Cost Per Click (CPC)</span>
                <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400 font-mono block mt-2">
                  ${cpc.toFixed(2)}
                </span>
                <span className="text-xxs text-slate-400 dark:text-slate-500 font-mono block mt-3 leading-relaxed">
                  {t.dashboardFormulaCpc}
                </span>
              </div>

              {/* ROI Card */}
              <div className={`rounded-2xl border bg-white dark:bg-slate-900 p-5 shadow-xs text-start relative overflow-hidden group ${
                roi >= 0 ? 'border-emerald-200 dark:border-emerald-950/50' : 'border-rose-200 dark:border-rose-950/50'
              }`}>
                <div className={`absolute top-0 left-0 h-1.5 w-full ${roi >= 0 ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                <span className="text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">ROI %</span>
                <span className={`text-2xl font-black font-mono block mt-2 ${roi >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {roi >= 0 ? '+' : ''}{roi.toFixed(1)}%
                </span>
                <span className="text-xxs text-slate-400 dark:text-slate-500 font-mono block mt-3 leading-relaxed">
                  {t.dashboardFormulaRoi}
                </span>
              </div>

            </div>

            {/* Campaign Secondary Metrics Detail Card */}
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-xs text-start">
              <h3 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-850 pb-3 mb-4">
                {t.dashboardChartTitle}
              </h3>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-6">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 p-3 border border-slate-100 dark:border-slate-850">
                  <span className="block text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase">CPM (Cost Per Mil)</span>
                  <span className="mt-1 block text-lg font-black font-mono text-slate-800 dark:text-slate-200">${cpm.toFixed(2)}</span>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 p-3 border border-slate-100 dark:border-slate-850">
                  <span className="block text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase">CPA (Per Conv)</span>
                  <span className="mt-1 block text-lg font-black font-mono text-slate-800 dark:text-slate-200">${cpa.toFixed(2)}</span>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 p-3 border border-slate-100 dark:border-slate-850">
                  <span className="block text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase">Profit Margin</span>
                  <span className={`mt-1 block text-lg font-black font-mono ${revenue >= spend ? 'text-emerald-600 dark:text-emerald-450' : 'text-rose-600'}`}>
                    ${(revenue - spend).toFixed(0)}
                  </span>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 p-3 border border-slate-100 dark:border-slate-850">
                  <span className="block text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase">Conv Rate</span>
                  <span className="mt-1 block text-lg font-black font-mono text-slate-800 dark:text-slate-200">
                    {currentClicks > 0 ? ((currentConversions / currentClicks) * 100).toFixed(1) : 0}%
                  </span>
                </div>
              </div>

              {/* Creative Visual Chart - Relative Bars comparing Spend and Revenue */}
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    <span>{t.dashboardSpend}</span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">${formatNum(spend)}</span>
                  </div>
                  <div className="h-4 w-full bg-slate-100 dark:bg-slate-950 rounded-md overflow-hidden relative">
                    <div 
                      className="h-full bg-slate-400 dark:bg-slate-700 transition-all duration-500"
                      style={{ width: `${Math.min(100, (spend / Math.max(spend, revenue)) * 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    <span>{t.dashboardRevenue}</span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">${formatNum(revenue)}</span>
                  </div>
                  <div className="h-4 w-full bg-slate-100 dark:bg-slate-950 rounded-md overflow-hidden relative">
                    <div 
                      className={`h-full transition-all duration-500 ${revenue >= spend ? 'bg-emerald-500' : 'bg-rose-400'}`}
                      style={{ width: `${Math.min(100, (revenue / Math.max(spend, revenue)) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Status banner */}
              <div className={`mt-6 rounded-xl p-3 text-xs font-semibold border ${
                roi >= 0 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900/50' 
                  : 'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900/50'
              }`}>
                {roi >= 0 ? (
                  <span>🚀 {t.dashboardInteractiveAlert} ROI: +{roi.toFixed(0)}%</span>
                ) : (
                  <span>⚠️ Warning: Campaign is operating at a net loss of ${Math.abs(revenue - spend).toFixed(0)}. Adjust clicks or conversions to optimize profit!</span>
                )}
              </div>

            </div>

          </div>

        </div>
        
      </div>
    </section>
  );
}

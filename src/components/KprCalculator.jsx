import { useState, useMemo } from "react";
import { Calculator } from "lucide-react";
import { formatIDR } from "../data/properties.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const TENOR_OPTIONS = [5, 10, 15, 20, 25, 30];

/**
 * Interactive KPR mortgage calculator using standard annuity amortization.
 */
export default function KprCalculator({ initialPrice = 5000000000, isRent = false }) {
  const { t } = useLanguage();

  const basePrice = isRent ? Math.max(initialPrice * 12, 3500000000) : initialPrice;
  const [price, setPrice] = useState(basePrice);
  const [dpPercent, setDpPercent] = useState(20);
  const [tenorYears, setTenorYears] = useState(15);
  const [interestRate, setInterestRate] = useState(7.25);

  const dpAmount = Math.round((price * dpPercent) / 100);

  function handleDpNominalChange(rawVal) {
    const num = Math.max(0, Number(rawVal) || 0);
    if (price <= 0) return;
    const pct = Math.min(90, Math.max(0, (num / price) * 100));
    setDpPercent(Number(pct.toFixed(1)));
  }

  const simulation = useMemo(() => {
    const safePrice = Math.max(0, Number(price) || 0);
    const safeDp = Math.min(safePrice, Math.round((safePrice * dpPercent) / 100));
    const principal = Math.max(0, safePrice - safeDp);
    const months = Math.max(1, (Number(tenorYears) || 1) * 12);
    const monthlyRate = Math.max(0, Number(interestRate) || 0) / 100 / 12;

    let monthlyInstallment = 0;
    if (principal > 0) {
      if (monthlyRate === 0) {
        monthlyInstallment = principal / months;
      } else {
        const factor = Math.pow(1 + monthlyRate, months);
        monthlyInstallment = (principal * monthlyRate * factor) / (factor - 1);
      }
    }

    const totalPayment = monthlyInstallment * months;
    const totalInterest = Math.max(0, totalPayment - principal);
    const dpRatio = safePrice > 0 ? Math.round((safeDp / safePrice) * 100) : 0;

    return {
      principal: Math.round(principal),
      monthlyInstallment: Math.round(monthlyInstallment),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
      dpRatio,
      loanRatio: 100 - dpRatio,
    };
  }, [price, dpPercent, tenorYears, interestRate]);

  return (
    <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8 space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#B85E40] font-semibold">
            <Calculator className="w-3.5 h-3.5" />
            {t("kpr.badge")}
          </span>
          <h2 className="font-serif text-3xl text-[#2B2623] mt-1">
            {t("kpr.title")}
          </h2>
          <p className="text-sm text-[#77736F] mt-1 max-w-2xl">
            {t("kpr.subtitle")}
          </p>
        </div>
      </div>

      {isRent && (
        <div className="rounded-xl bg-[#B85E40]/10 border border-[#B85E40]/30 px-4 py-3 text-xs text-[#2B2623]">
          {t("kpr.rentNote")}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#33394C] mb-2">
              {t("kpr.propertyPrice")}
            </label>
            <input
              type="number"
              min="100000000"
              step="50000000"
              value={price}
              onChange={(e) => setPrice(Math.max(0, Number(e.target.value) || 0))}
              className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm font-semibold text-[#2B2623]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] font-semibold text-[#33394C] mb-2">
                <span>{t("kpr.downPaymentPct")}</span>
                <span className="text-[#B85E40]">{dpPercent}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="80"
                step="1"
                value={dpPercent}
                onChange={(e) => setDpPercent(Number(e.target.value))}
                className="w-full accent-[#B85E40] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#77736F] mt-1">
                <span>5%</span>
                <span>30%</span>
                <span>50%</span>
                <span>80%</span>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#33394C] mb-2">
                {t("kpr.downPaymentAmount")}
              </label>
              <input
                type="number"
                min="0"
                step="25000000"
                value={dpAmount}
                onChange={(e) => handleDpNominalChange(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm text-[#2B2623]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#33394C] mb-2">
                {t("kpr.tenorLabel")}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {TENOR_OPTIONS.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setTenorYears(yr)}
                    className={`py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      tenorYears === yr
                        ? "bg-[#33394C] text-[#F3F0E7]"
                        : "bg-[#F3F0E7] border border-[#D6C7B0] text-[#33394C] hover:border-[#B85E40]"
                    }`}
                  >
                    {yr} {t("kpr.yearsUnit")}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#33394C] mb-2">
                {t("kpr.interestLabel")}
              </label>
              <input
                type="number"
                min="0"
                max="25"
                step="0.25"
                value={interestRate}
                onChange={(e) =>
                  setInterestRate(Math.max(0, Math.min(25, Number(e.target.value) || 0)))
                }
                className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm font-semibold text-[#2B2623]"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {[5.5, 7.25, 8.75, 10.5].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setInterestRate(preset)}
                    className="px-2.5 py-1 rounded-full bg-[#F3F0E7] border border-[#D6C7B0] text-[11px] text-[#77736F] hover:text-[#2B2623] cursor-pointer"
                  >
                    {preset}%
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-5 rounded-2xl bg-[#33394C] text-[#F3F0E7] p-6 sm:p-7 space-y-5">
          <div>
            <span className="text-xs uppercase tracking-[0.18em] text-[#D6C7B0]">
              {t("kpr.monthlyInstallment")}
            </span>
            <p className="font-serif text-3xl sm:text-4xl font-semibold mt-1 text-[#F3F0E7]">
              {formatIDR(simulation.monthlyInstallment)}
              <span className="text-sm font-sans font-normal text-[#D6C7B0] ml-1">
                {t("common.perMonth")}
              </span>
            </p>
          </div>

          {/* Visual Ratio Bar */}
          <div className="space-y-2">
            <div className="h-2.5 w-full rounded-full bg-[#F3F0E7]/15 overflow-hidden flex">
              <div
                style={{ width: `${simulation.dpRatio}%` }}
                className="bg-[#B85E40] h-full transition-all"
              />
              <div
                style={{ width: `${simulation.loanRatio}%` }}
                className="bg-[#D6C7B0] h-full transition-all"
              />
            </div>
            <div className="flex justify-between text-[11px] text-[#D6C7B0]">
              <span>
                {t("kpr.dpShare")} ({simulation.dpRatio}%)
              </span>
              <span>
                {t("kpr.loanShare")} ({simulation.loanRatio}%)
              </span>
            </div>
          </div>

          <div className="space-y-3 pt-3 border-t border-[#F3F0E7]/15 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#D6C7B0]">{t("kpr.loanPrincipal")}</span>
              <strong className="text-sm text-[#F3F0E7]">
                {formatIDR(simulation.principal)}
              </strong>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#D6C7B0]">{t("kpr.totalInterest")}</span>
              <strong className="text-sm text-[#F3F0E7]">
                {formatIDR(simulation.totalInterest)}
              </strong>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F3F0E7]/15">
              <span className="text-[#D6C7B0]">{t("kpr.totalPayment")}</span>
              <strong className="text-sm text-[#F3F0E7]">
                {formatIDR(simulation.totalPayment)}
              </strong>
            </div>
          </div>

          <p className="text-[11px] text-[#D6C7B0]/80 leading-relaxed">
            {t("kpr.disclaimer")}
          </p>
        </div>
      </div>
    </section>
  );
}

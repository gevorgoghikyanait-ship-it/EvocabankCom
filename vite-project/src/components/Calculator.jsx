import { useState } from "react";

export default function Calculators() {
  const [activeTab, setActiveTab] = useState("loan");
  const [amount, setAmount] = useState(0);
  const [months, setMonths] = useState(1);
  const [rate, setRate] = useState(1);
  const [repaymentType, setRepaymentType] = useState("graduated");
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    const p = Number(amount) || 0;
    const n = Math.max(1, Number(months) || 1);
    const monthlyRate = (Number(rate) || 0) / 100 / 12;

    if (activeTab === "deposit") {
      const interest = p * ((Number(rate) || 0) / 100) * (n / 12);
      setResult({
        label: "Կուտակվող տոկոսագումար",
        value: `${Math.round(interest).toLocaleString()} ֏`,
      });
      return;
    }

    if (monthlyRate === 0) {
      setResult({
        label: "Ամսական վճար",
        value: `${Math.round(p / n).toLocaleString()} ֏`,
      });
      return;
    }

    const monthlyPayment =
      repaymentType === "annuity"
        ? (p * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -n))
        : p / n + p * monthlyRate;

    setResult({
      label: "Մոտավոր ամսական վճար",
      value: `${Math.round(monthlyPayment).toLocaleString()} ֏`,
    });
  };

  return (
    <section className="max-w-5xl mx-auto py-16 px-6">
      <h2 className="text-4xl font-bold text-[#2b2b2b] mb-8">Հաշվիչներ</h2>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => {
            setActiveTab("loan");
            setResult(null);
          }}
          className={`px-8 py-3.5 rounded-t-2xl font-semibold text-sm cursor-pointer transition ${
            activeTab === "loan"
              ? "bg-white text-[#2b2b2b] shadow-sm"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          Վարկ
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab("deposit");
            setResult(null);
          }}
          className={`px-8 py-3.5 rounded-t-2xl font-semibold text-sm cursor-pointer transition ${
            activeTab === "deposit"
              ? "bg-white text-[#2b2b2b] shadow-sm"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          Ավանդ
        </button>
      </div>

      <div className="bg-white rounded-b-3xl rounded-tr-3xl p-8 md:p-10 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {/* 1. Գումար */}
          <div>
            <div className="border border-gray-200 rounded-xl px-4 py-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">
                {activeTab === "loan" ? "Վարկի գումար" : "Ավանդի գումար"}
              </span>
              <input
                type="number"
                min="0"
                max="50000000"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="text-right font-bold text-lg text-[#2b2b2b] w-32 outline-none"
              />
            </div>
            <input
              type="range"
              min="0"
              max="50000000"
              step="10000"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full accent-[#5e00d6] mt-2 cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>0</span>
              <span>50000000</span>
            </div>
          </div>

          {/* 2. Ժամկետ */}
          <div>
            <div className="border border-gray-200 rounded-xl px-4 py-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">Ժամկետ</span>
              <div className="flex items-center gap-1 font-bold text-lg text-[#2b2b2b]">
                <input
                  type="number"
                  min="1"
                  max="1200"
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="text-right w-16 outline-none"
                />
                <span>ամիս</span>
              </div>
            </div>
            <input
              type="range"
              min="1"
              max="1200"
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="w-full accent-[#5e00d6] mt-2 cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>1 ամիս</span>
              <span>1200 ամիս</span>
            </div>
          </div>

          {/* 3. Տարեկան տոկոսադրույք */}
          <div>
            <div className="border border-gray-200 rounded-xl px-4 py-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">Տարեկան տոկոսադրույք</span>
              <div className="flex items-center gap-1 font-bold text-lg text-[#2b2b2b]">
                <input
                  type="number"
                  min="1"
                  max="36"
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="text-right w-14 outline-none"
                />
                <span>%</span>
              </div>
            </div>
            <input
              type="range"
              min="1"
              max="36"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full accent-[#5e00d6] mt-2 cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>1 %</span>
              <span>36 %</span>
            </div>
          </div>

          {/* 4. Մարման ձև */}
          {activeTab === "loan" && (
            <div className="flex flex-col justify-center">
              <span className="text-xs text-gray-500 mb-3">Մարման ձև</span>
              <div className="flex items-center gap-10">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="radio"
                    name="repayment"
                    checked={repaymentType === "graduated"}
                    onChange={() => setRepaymentType("graduated")}
                    className="w-4 h-4 accent-[#5e00d6] cursor-pointer"
                  />
                  <span className="text-sm font-medium text-[#2b2b2b]">
                    Զսպանակաձև
                  </span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="radio"
                    name="repayment"
                    checked={repaymentType === "annuity"}
                    onChange={() => setRepaymentType("annuity")}
                    className="w-4 h-4 accent-[#5e00d6] cursor-pointer"
                  />
                  <span className="text-sm font-medium text-[#2b2b2b]">
                    Անուիտետ
                  </span>
                </label>
              </div>
            </div>
          )}
        </div>

        {result && (
          <div className="mt-8 p-4 rounded-2xl bg-[#f7f3ff] flex items-center justify-between">
            <span className="text-sm text-gray-700">{result.label}</span>
            <span className="text-xl font-bold text-[#5e00d6]">
              {result.value}
            </span>
          </div>
        )}

        <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            Բոլոր հաշվարկները կրում են մոտավոր բնույթ և չեն հանդիսանում
            հրապարակային առաջարկ:
          </p>
          <button
            type="button"
            onClick={handleCalculate}
            className="bg-[#5e00d6] hover:bg-[#4b00ad] transition text-white font-semibold px-12 py-3.5 rounded-full cursor-pointer shrink-0"
          >
            Հաշվել
          </button>
        </div>
      </div>
    </section>
  );
}
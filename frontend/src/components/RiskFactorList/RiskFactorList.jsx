function RiskFactorList({ factors }) {
    if (!factors || factors.length === 0) return null;

    return (
        <div className="space-y-4">
            {factors.map((factor, index) => (
                <div
                    key={index}
                    className="bg-slate-100 rounded-xl p-4 border border-slate-200"
                >
                    <p className="font-semibold text-lg">
                        {factor.label || factor.feature}
                    </p>
                    <p className="text-xs text-slate-400 mt-1 font-mono">
                        {factor.feature}
                    </p>
                </div>
            ))}
        </div>
    );
}

export default RiskFactorList;

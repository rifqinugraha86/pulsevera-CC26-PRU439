import { useLocation, Link } from 'react-router-dom';
import RiskGauge from '../components/RiskGauge/RiskGauge';
import RiskFactorList from '../components/RiskFactorList/RiskFactorList';
import RecommendationList from '../components/RecommendationList/RecommendationList';

const RISK_COLOR = {
    Rendah: 'text-green-600',
    Sedang: 'text-yellow-500',
    Tinggi: 'text-red-600',
};

function Result() {
    const location = useLocation();
    const data = location.state;

    if (!data) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-100">
                <div className="text-center">
                    <p className="text-xl font-semibold mb-4">Tidak ada data prediksi.</p>
                    <Link
                        to="/"
                        className="inline-block bg-slate-900 hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                    >
                        Kembali ke Beranda
                    </Link>
                </div>
            </div>
        );
    }

    const {
        risk_score,
        risk_percent,
        risk_label,
        top_risk_factors,
        recommendations,
        model_used,
        inference_ms,
    } = data;

    const riskColor = RISK_COLOR[risk_label] || 'text-slate-800';

    return (
        <div className="min-h-screen bg-slate-200 py-10 px-4">
            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">

                <h1 className="text-3xl font-bold mb-2 text-center">Hasil Prediksi</h1>

                {model_used && (
                    <p className="text-center text-sm text-slate-400 mb-8">
                        Model: {model_used} · {inference_ms?.toFixed(0) ?? '~'} ms
                    </p>
                )}

                <div className="mb-6">
                    <RiskGauge riskScore={risk_score} />
                </div>

                <div className="mb-10 text-center">
                    <p className="text-slate-500 mb-1">Tingkat Risiko</p>
                    <h2 className={`text-5xl font-bold ${riskColor}`}>
                        {risk_label}
                    </h2>
                    <p className="text-slate-400 text-sm mt-1">
                        Skor: {risk_percent?.toFixed(1) ?? Math.round(risk_score * 100)}%
                    </p>
                </div>

                <div className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">Faktor Risiko Utama</h2>
                    <RiskFactorList factors={top_risk_factors} />
                </div>

                <div className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">Rekomendasi</h2>
                    <RecommendationList recommendations={recommendations} />
                </div>

                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-xs text-amber-900 mb-8">
                    <strong>Disclaimer:</strong> Hasil ini bersifat indikatif dan tidak menggantikan
                    diagnosis atau konsultasi medis profesional.
                </div>

                <div className="text-center">
                    <Link
                        to="/"
                        className="inline-block bg-slate-900 hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                    >
                        Kembali ke Beranda
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Result;

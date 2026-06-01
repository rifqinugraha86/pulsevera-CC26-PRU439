import RiskForm from '../components/RiskForm/RiskForm';

function CheckRisk() {
    return (

        <div className="min-h-screen bg-slate-200 px-4 py-10">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-5xl font-bold text-slate-900 mb-4">
                        Cek Risiko Penyakit Jantung
                    </h1>

                    <p className="text-slate-600 text-lg">
                        Isi data kesehatan Anda untuk melihat
                        estimasi risiko penyakit jantung berbasis AI.
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <RiskForm />
                </div>
            </div>
        </div>
    );
}

export default CheckRisk;
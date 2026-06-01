import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Home() {
    return (
        <>
            <Navbar />

            <main className="bg-slate-950 text-white">

                <section className="min-h-screen flex items-center px-4 py-20">
                    <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                        <div>
                            <span className="inline-block bg-red-500/10 text-red-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                                Pulsevera AI Health Prediction
                            </span>

                            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                                Prediksi Risiko
                                Penyakit Jantung
                                Berbasis AI
                            </h1>

                            <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-2xl">
                                Pulsevera membantu Anda mengetahui estimasi
                                risiko penyakit jantung berdasarkan gaya hidup,
                                kondisi kesehatan, dan kebiasaan harian
                                menggunakan teknologi Artificial Intelligence.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Link
                                    to="/check-risk"
                                    className="bg-red-500 hover:bg-red-600 px-8 py-4 rounded-2xl font-semibold transition duration-300 shadow-lg"
                                >
                                    Cek Risiko Sekarang
                                </Link>

                                <a
                                    href="#about"
                                    className="border border-slate-700 hover:border-slate-500 hover:bg-slate-900 px-8 py-4 rounded-2xl font-semibold transition duration-300"
                                >
                                    Pelajari Lebih Lanjut
                                </a>
                            </div>
                        </div>

                        <div className="flex justify-center">
                            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">

                                <div className="mb-8">
                                    <p className="text-slate-400 mb-3">
                                        Estimasi Risiko
                                    </p>

                                    <h2 className="text-7xl font-bold text-red-500 mb-2">
                                        78%
                                    </h2>

                                    <span className="inline-block bg-red-500/20 text-red-400 px-4 py-2 rounded-full font-semibold">
                                        Risiko Tinggi
                                    </span>
                                </div>

                                <div className="space-y-4">

                                    <div className="bg-slate-800 rounded-2xl p-5">
                                        <h3 className="text-lg font-semibold mb-2">
                                            BMI Tinggi
                                        </h3>

                                        <p className="text-sm text-slate-400 leading-relaxed">
                                            Berat badan berlebih meningkatkan
                                            beban kerja jantung dan tekanan darah.
                                        </p>
                                    </div>

                                    <div className="bg-slate-800 rounded-2xl p-5">
                                        <h3 className="text-lg font-semibold mb-2">
                                            Status Merokok
                                        </h3>

                                        <p className="text-sm text-slate-400 leading-relaxed">
                                            Merokok meningkatkan risiko kerusakan
                                            pembuluh darah dan jantung.
                                        </p>
                                    </div>

                                    <div className="bg-slate-800 rounded-2xl p-5">
                                        <h3 className="text-lg font-semibold mb-2">
                                            Kurang Aktivitas Fisik
                                        </h3>

                                        <p className="text-sm text-slate-400 leading-relaxed">
                                            Aktivitas fisik rendah berkaitan
                                            dengan meningkatnya risiko penyakit kronis.
                                        </p>
                                    </div>

                                </div>
                            </div>
                        </div>

                    </div>
                </section>

                <section
                    id="about"
                    className="bg-slate-400 text-slate-900 px-4 py-24"
                >
                    <div className="max-w-5xl mx-auto text-center">

                        <h2 className="text-4xl md:text-5xl font-bold mb-8">
                            Mengapa Pulsevera?
                        </h2>

                        <p className="text-lg text-slate-800 leading-relaxed">
                            Pulsevera dikembangkan untuk membantu pengguna
                            memahami risiko penyakit jantung lebih awal
                            melalui sistem prediksi berbasis machine learning.
                            Analisis dilakukan menggunakan data gaya hidup
                            dan kesehatan sehingga pengguna memperoleh
                            hasil prediksi yang cepat, informatif,
                            dan mudah dipahami.
                        </p>

                    </div>
                </section>

            </main>
        </>
    );
}

export default Home;
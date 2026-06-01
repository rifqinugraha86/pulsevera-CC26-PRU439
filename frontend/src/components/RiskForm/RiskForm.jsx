import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { predictRisk } from '../../services/api';

const AGE_OPTIONS = [
    { value: 1, label: '18 – 24' },
    { value: 2, label: '25 – 29' },
    { value: 3, label: '30 – 34' },
    { value: 4, label: '35 – 39' },
    { value: 5, label: '40 – 44' },
    { value: 6, label: '45 – 49' },
    { value: 7, label: '50 – 54' },
    { value: 8, label: '55 – 59' },
    { value: 9, label: '60 – 64' },
    { value: 10, label: '65 – 69' },
    { value: 11, label: '70 – 74' },
    { value: 12, label: '75 – 79' },
    { value: 13, label: '80+' },
];

function RiskForm() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        sex: 'Male',
        age_category: 1,
        weight_kg: '',
        height_cm: '',
        physical_activities: 'Yes',
        sleep_hours: 7,
        smoker_status: 'Never',
        alcohol: 'No',
        general_health: 'Good',
        diabetes: 'No',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        try {
            setLoading(true);

            const heightMeters = Number(formData.height_cm) / 100;

            const payload = {
                sex: formData.sex,
                age_category: Number(formData.age_category),
                height_meters: heightMeters,
                weight_kg: Number(formData.weight_kg),
                sleep_hours: Number(formData.sleep_hours),
                physical_activities: formData.physical_activities,
                smoker_status: formData.smoker_status,
                alcohol: formData.alcohol,
                general_health: formData.general_health,
                diabetes: formData.diabetes,
            };

            const result = await predictRisk(payload);

            navigate('/result', { state: result });

        } catch (err) {
            console.error(err);
            const msg = err?.response?.data?.error || 'Gagal mendapatkan prediksi. Coba lagi.';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
            <div>
                <label className="block mb-2 font-medium">Jenis Kelamin</label>
                <div className="flex gap-6">
                    <label className="flex items-center gap-2">
                        <input
                            type="radio"
                            name="sex"
                            value="Male"
                            checked={formData.sex === 'Male'}
                            onChange={handleChange}
                        />
                        Laki-laki
                    </label>
                    <label className="flex items-center gap-2">
                        <input
                            type="radio"
                            name="sex"
                            value="Female"
                            checked={formData.sex === 'Female'}
                            onChange={handleChange}
                        />
                        Perempuan
                    </label>
                </div>
            </div>

            <div>
                <label className="block mb-2 font-medium">Kategori Usia</label>
                <select
                    name="age_category"
                    value={formData.age_category}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                >
                    {AGE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="block mb-2 font-medium">Berat Badan (kg)</label>
                <input
                    type="number"
                    name="weight_kg"
                    value={formData.weight_kg}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                    min="30"
                    max="200"
                    step="0.1"
                    required
                />
            </div>

            <div>
                <label className="block mb-2 font-medium">Tinggi Badan (cm)</label>
                <input
                    type="number"
                    name="height_cm"
                    value={formData.height_cm}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                    min="100"
                    max="250"
                    required
                />
            </div>

            <div>
                <label className="block mb-2 font-medium">Aktivitas Fisik</label>
                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={() => setFormData({ ...formData, physical_activities: 'Yes' })}
                        className={`px-4 py-2 rounded-lg transition ${formData.physical_activities === 'Yes' ? 'bg-green-500 text-white' : 'bg-slate-200'}`}
                    >
                        Ya
                    </button>
                    <button
                        type="button"
                        onClick={() => setFormData({ ...formData, physical_activities: 'No' })}
                        className={`px-4 py-2 rounded-lg transition ${formData.physical_activities === 'No' ? 'bg-red-500 text-white' : 'bg-slate-200'}`}
                    >
                        Tidak
                    </button>
                </div>
            </div>

            <div>
                <label className="block mb-2 font-medium">Jam Tidur</label>
                <input
                    type="range"
                    min="1"
                    max="14"
                    name="sleep_hours"
                    value={formData.sleep_hours}
                    onChange={handleChange}
                    className="w-full"
                />
                <p className="mt-2 text-sm text-slate-500">{formData.sleep_hours} jam</p>
            </div>

            <div>
                <label className="block mb-2 font-medium">Status Merokok</label>
                <select
                    name="smoker_status"
                    value={formData.smoker_status}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                >
                    <option value="Never">Tidak Pernah</option>
                    <option value="Former">Mantan Perokok</option>
                    <option value="Current-some">Perokok Kadang</option>
                    <option value="Current-every">Perokok Setiap Hari</option>
                </select>
            </div>

            <div>
                <label className="block mb-2 font-medium">Konsumsi Alkohol</label>
                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={() => setFormData({ ...formData, alcohol: 'Yes' })}
                        className={`px-4 py-2 rounded-lg transition ${formData.alcohol === 'Yes' ? 'bg-green-500 text-white' : 'bg-slate-200'}`}
                    >
                        Ya
                    </button>
                    <button
                        type="button"
                        onClick={() => setFormData({ ...formData, alcohol: 'No' })}
                        className={`px-4 py-2 rounded-lg transition ${formData.alcohol === 'No' ? 'bg-red-500 text-white' : 'bg-slate-200'}`}
                    >
                        Tidak
                    </button>
                </div>
            </div>

            <div>
                <label className="block mb-2 font-medium">Kesehatan Umum</label>
                <select
                    name="general_health"
                    value={formData.general_health}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                >
                    <option value="Poor">Buruk</option>
                    <option value="Fair">Cukup</option>
                    <option value="Good">Baik</option>
                    <option value="Very good">Sangat Baik</option>
                    <option value="Excellent">Sangat Baik Sekali</option>
                </select>
            </div>

            <div>
                <label className="block mb-2 font-medium">Riwayat Diabetes</label>
                <select
                    name="diabetes"
                    value={formData.diabetes}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                >
                    <option value="No">Tidak</option>
                    <option value="Pre-diabetes">Pre-diabetes</option>
                    <option value="Yes">Ya</option>
                </select>
            </div>

            {error && (
                <div className="md:col-span-2 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">
                    {error}
                </div>
            )}

            <div className="md:col-span-2">
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-red-500 hover:bg-red-600 disabled:bg-slate-400 text-white py-4 rounded-xl font-semibold transition"
                >
                    {loading ? 'Memproses...' : 'Prediksi Risiko'}
                </button>
            </div>
        </form>
    );
}

export default RiskForm;

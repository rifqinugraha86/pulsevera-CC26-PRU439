function ResultCard({ title, value, color }) {
    return (
        <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-200">
            <p className="text-slate-500 mb-2">
                {title}
            </p>

            <h2 className={`text-4xl font-bold ${color}`}>
                {value}
            </h2>
        </div>
    );
}

export default ResultCard;
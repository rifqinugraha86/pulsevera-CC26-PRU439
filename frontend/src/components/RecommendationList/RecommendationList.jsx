function RecommendationList({ recommendations }) {
    return (
        <div className="space-y-4">
            {recommendations.map((rec, index) => (
                <div
                    key={index}
                    className="bg-green-100 rounded-xl p-4 border border-green-200"
                >
                    <p className="font-medium text-green-800">
                        {rec}
                    </p>
                </div>
            ))}
        </div>
    );
}

export default RecommendationList;
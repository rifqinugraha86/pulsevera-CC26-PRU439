import {
    RadialBarChart,
    RadialBar,
    PolarAngleAxis,
    ResponsiveContainer,
} from 'recharts';

function RiskGauge({ riskScore }) {
    const percentage = Math.round(riskScore * 100);

    const data = [
        {
            name: 'Risk',
            value: percentage,
        },
    ];

    return (
        <div className="w-full h-[300px] mb-10">
            <ResponsiveContainer>
                <RadialBarChart
                    innerRadius="70%"
                    outerRadius="100%"
                    data={data}
                    startAngle={180}
                    endAngle={0}
                >
                    <PolarAngleAxis
                        type="number"
                        domain={[0, 100]}
                        angleAxisId={0}
                        tick={false}
                    />

                    <RadialBar
                        background
                        dataKey="value"
                        cornerRadius={20}
                    />
                </RadialBarChart>
            </ResponsiveContainer>

            <div className="text-center -mt-32">
                <p className="text-5xl font-bold text-slate-800">
                    {percentage}%
                </p>

                <p className="text-slate-500 mt-2">
                    Tingkat Risiko
                </p>
            </div>
        </div>
    );
}

export default RiskGauge;
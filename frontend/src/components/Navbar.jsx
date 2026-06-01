import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="bg-slate-950 text-white shadow-lg">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link
                    to="/"
                    className="text-2xl font-bold text-red-500"
                >
                    Pulsevera
                </Link>

                <div className="flex items-center gap-6">
                    <Link
                        to="/"
                        className="hover:text-red-400 transition"
                    >
                        Beranda
                    </Link>

                    <Link
                        to="/check-risk"
                        className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold transition"
                    >
                        Cek Risiko
                    </Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
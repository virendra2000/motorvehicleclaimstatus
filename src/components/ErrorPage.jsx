const ErrorPage = () => {
    return (
        <>
            <div className="bg-slate-200 text-white min-h-screen flex items-center justify-center font-sans">
            <div className="text-center p-8 bg-slate-100 text-black rounded-2xl shadow-md shadow-slate-500 mx-auto transform hover:scale-105 transition-transform duration-300">
                <div className="mb-4">
                    <svg className="mx-auto h-24 w-24 text-red-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
                <h1 className="text-5xl md:text-6xl font-extrabold text-red-500 mb-2 tracking-wide">404</h1>
                <p className="text-2xl md:text-3xl font-semibold text-blue-600 mb-4">Page Not Found</p>
                <p className="text-gray-900 mb-8">
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>
                <div className="space-y-4 sm:space-y-0 sm:space-x-4 flex flex-col sm:flex-row justify-center">
                    <a href="/" className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-indigo-700 transition duration-300 ease-in-out transform hover:-translate-y-1">
                        Go to Homepage
                    </a>
                    <button onClick={() => window.history.back()} className="bg-gray-700 text-gray-300 font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-gray-600 transition duration-300 ease-in-out transform hover:-translate-y-1">
                        Go Back
                    </button>
                </div>
            </div>
        </div>
        </>
    )
}
export default ErrorPage;
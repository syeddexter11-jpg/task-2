import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-gray-50">
      <body className="bg-gray-50 text-gray-900">
        {/* 🔝 HEADER */}
        <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
            {/* 🔷 Logo + Title */}
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-indigo-600 to-blue-500 p-2 rounded-xl shadow">
                <span className="text-white text-sm font-bold">F</span>
              </div>
              <h1 className="text-lg font-semibold tracking-tight">
                Form Dashboard
              </h1>
            </div>

            <span className="text-sm text-gray-500">User Registration</span>
          </div>
        </header>

        {/* 📦 MAIN */}
        <main className="max-w-7xl mx-auto px-6 py-10 min-h-[80vh]">
          {/* 🔹 Page Heading */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-semibold text-gray-800">
              Create Your Account
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Fill out the form below to register
            </p>
          </div>

          {/* 🔹 Content */}
          <div className="flex justify-center w-full">{children}</div>
        </main>

        {/* 🔻 FOOTER */}
        <footer className="bg-gray-900 text-gray-300 mt-10">
          <div className="max-w-7xl mx-auto px-6 py-6 text-center">
            <p className="text-sm mb-2">
              © {new Date().getFullYear()} Form Dashboard
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow p-4">
        <h1 className="text-2xl font-bold text-gray-800">
          CRBT Nexus
        </h1>
      </header>

      <main className="p-6 max-w-6xl mx-auto">
        {children}
      </main>
    </div>
  );
}

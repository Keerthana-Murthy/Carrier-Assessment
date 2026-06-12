import Home from "./pages/Home";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto p-6">
          <h1 className="text-4xl font-bold">
            HVAC System Diagnostic & Configuration Reference
          </h1>

          <p className="mt-2">
            A consolidated reference for system status indicators, fault diagnostics, installer settings, menu navigation options, and component testing procedures.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <Home />
      </main>
    </div>
  );
}
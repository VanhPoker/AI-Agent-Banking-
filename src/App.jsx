
import './App.css'
import Pages from "@/pages/index.jsx"
import { Toaster } from "@/components/ui/toaster"
import { ErrorBoundary } from "react-error-boundary"

function ErrorFallback({ error }) {
  return (
    <div role="alert" className="p-4 bg-red-50 border border-red-200 rounded">
      <h2 className="text-red-800 font-semibold">Something went wrong:</h2>
      <pre className="text-red-600 text-sm mt-2">{error.message}</pre>
    </div>
  )
}

function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Pages />
      <Toaster />
    </ErrorBoundary>
  )
}

export default App 

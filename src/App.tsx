
import './App.css'
import AppRoutes from './Routes/AppRoutes'
import RtlProvider from './theme/RtlProvider'

function App() {
  return (
    <RtlProvider>
     <AppRoutes/>
    </RtlProvider>
  )
}

export default App

import { MantineProvider } from '@mantine/core'
import { SpeedInsights } from "@vercel/speed-insights/react"
import Home from './Home'
import { VhBackground } from './vectorheart/VhBackground'
import { cssVariablesResolver, theme } from './vectorheart/theme'
// The .layer build puts Mantine in a CSS layer, so the two files below always win
import '@mantine/core/styles.layer.css'
import './vectorheart/vectorheart.css'
import './index.css'

function App() {

  return (
    // use forceColorScheme='dark' with the night livery
    <MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver} forceColorScheme='light'>
      <VhBackground variant='grid' />
      <div className='vh-progress' />
      <Home />
      <SpeedInsights />
    </MantineProvider>
  )
}

export default App

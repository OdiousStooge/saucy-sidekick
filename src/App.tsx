import { useAppStore } from './store/useAppStore'
import { Layout } from './components/Layout'
import { AgeGate } from './components/AgeGate'
import { Home } from './pages/Home'
import { CategorySelect } from './pages/CategorySelect'
import { Explore } from './pages/Explore'
import { Favorites } from './pages/Favorites'

function App() {
  const currentPage = useAppStore((s) => s.currentPage)
  const ageConfirmed = useAppStore((s) => s.ageConfirmed)

  if (!ageConfirmed) {
    return <AgeGate />
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home />
      case 'category': return <CategorySelect />
      case 'explore': return <Explore />
      case 'favorites': return <Favorites />
      default: return <Home />
    }
  }

  return (
    <Layout>
      {renderPage()}
    </Layout>
  )
}

export default App

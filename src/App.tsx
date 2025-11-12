import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './store'
import SearchPage from './pages/SearchPage'
import DetailPage from './pages/DetailPage'
import Layout from './components/Layout'
import './styles/global.css'

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<SearchPage />} />
            <Route path="/anime/:id" element={<DetailPage />} />
          </Routes>
        </Layout>
      </Router>
    </Provider>
  )
}

export default App
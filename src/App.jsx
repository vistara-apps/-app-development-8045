import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { PhotoProvider } from './contexts/PhotoContext'
import { ClaimProvider } from './contexts/ClaimContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Upload from './pages/Upload'
import Claims from './pages/Claims'
import Photos from './pages/Photos'

function App() {
  return (
    <PhotoProvider>
      <ClaimProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/photos" element={<Photos />} />
            <Route path="/claims" element={<Claims />} />
          </Routes>
        </Layout>
      </ClaimProvider>
    </PhotoProvider>
  )
}

export default App
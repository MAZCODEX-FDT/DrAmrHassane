import { lazy, Suspense, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LangProvider } from './lib/i18n'
import Landing from './landing/Landing'

const DashLayout = lazy(() => import('./dashboard/Layout'))
const Overview = lazy(() => import('./dashboard/Overview'))
const Leads = lazy(() => import('./dashboard/Leads'))
const Schedule = lazy(() => import('./dashboard/Schedule'))
const Content = lazy(() => import('./dashboard/Content'))
const Analytics = lazy(() => import('./dashboard/Analytics'))
const Settings = lazy(() => import('./dashboard/Settings'))
const Login = lazy(() => import('./dashboard/Login'))
const BlogAdmin = lazy(() => import('./dashboard/Blog'))
const BlogIndex = lazy(() => import('./blog/Blog').then((m) => ({ default: m.BlogIndex })))
const BlogArticle = lazy(() => import('./blog/Blog').then((m) => ({ default: m.BlogArticle })))

function Admin() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('clinic.admin') === '1')
  if (!authed)
    return (
      <Login
        onLogin={() => {
          sessionStorage.setItem('clinic.admin', '1')
          setAuthed(true)
        }}
      />
    )
  return (
    <DashLayout
      onLogout={() => {
        sessionStorage.removeItem('clinic.admin')
        setAuthed(false)
      }}
    />
  )
}

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Suspense fallback={<div className="min-h-screen bg-ink" />}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/blog" element={<BlogIndex />} />
            <Route path="/blog/:slug" element={<BlogArticle />} />
            <Route path="/admin" element={<Admin />}>
              <Route index element={<Overview />} />
              <Route path="leads" element={<Leads />} />
              <Route path="schedule" element={<Schedule />} />
              <Route path="content" element={<Content />} />
              <Route path="blog" element={<BlogAdmin />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="*" element={<Landing />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </LangProvider>
  )
}

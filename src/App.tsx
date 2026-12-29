
import './App.css'
import { Route, Routes } from 'react-router'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import AppLayout from './layouts/AppLayout'
import CalendarPage from './pages/CalendarPage'
import TimelinePage from './pages/TimelinePage'
import DiaryDetailPage from './pages/DiaryDetailPage'
import DiaryWritePage from './pages/DiaryWritePage'
import ProfilePage from './pages/ProfilePage'
import NotFoundPage from './pages/NotFoundPage'
function App() {


  return (
    <Routes>
      <Route path='/' element={<LandingPage />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='/signup' element={<SignupPage />} />
      <Route element={<AppLayout />}>
        <Route path='/diary' element={<CalendarPage />} />
        <Route path='/diary/timeline' element={<TimelinePage />} />
        <Route path='/diary/new' element={<DiaryWritePage />} />
        <Route path='/diary/:date' element={<DiaryDetailPage />} />
        <Route path='/diary/:date/edit' element={<DiaryWritePage />} />
        <Route path='/profile' element={<ProfilePage />} />

      </Route>
        <Route path='*' element={<NotFoundPage />} />

    </Routes>
  )
}

export default App
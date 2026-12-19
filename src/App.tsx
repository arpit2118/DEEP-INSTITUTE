import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { Layout } from './components/Layout'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Courses = lazy(() => import('./pages/Courses'))
const ClassDetail = lazy(() => import('./pages/ClassDetail'))
const DeepMathematics = lazy(() => import('./pages/DeepMathematics'))
const Faculty = lazy(() => import('./pages/Faculty'))
const Results = lazy(() => import('./pages/Results'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="courses" element={<Courses />} />
              <Route path="courses/:classId" element={<ClassDetail />} />
              <Route path="deep-mathematics" element={<DeepMathematics />} />
              <Route path="faculty" element={<Faculty />} />
              <Route path="results" element={<Results />} />
              <Route path="gallery" element={<Gallery />} />
              <Route path="contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
    </LazyMotion>
  )
}

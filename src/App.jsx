import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx"
import MovieDetailPage from "./pages/MovieDetailPage.jsx"
import NotFoundPage from "./pages/NotFoundPage.jsx"
import { BrowserRouter, Routes, Route } from "react-router-dom"
function App() {


  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:id" element={<MovieDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
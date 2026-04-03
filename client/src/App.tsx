import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Login } from "./pages/Login"
import { ShowsListPage } from "./pages/ShowsListPage"
import { ShowDetailsPage } from "./pages/ShowDetailsPage"
import { AdminCreateShowPage } from "./pages/AdminCreateShowPage"

import { ProtectedRoute } from "./components/ProtectedRoute"

const App = () => { 
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* User Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/shows" element={<ShowsListPage />} />
          <Route path="/shows/:id" element={<ShowDetailsPage />} />
        </Route>

        {/* Admin Protected Routes */}
        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="/admin/create-show" element={<AdminCreateShowPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

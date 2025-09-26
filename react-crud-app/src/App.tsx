import './App.css'
import { Route, Routes } from 'react-router-dom'
import { PostList } from './pages/PostList'
import { PostCreate } from './pages/PostCreate'
import { PostEdit } from './pages/PostEdit'
import { PostShow } from './pages/PostShow'
import { RegisterForm } from './pages/RegisterForm'
import { LoginForm } from './pages/LoginForm'

function App() {

  return (
    <div>
      <Routes>
        <Route path='/' element={<PostList />} />
        <Route path='/create' element={<PostCreate />} />
        <Route path='/edit/:id' element={<PostEdit />} />
        <Route path='/show/:id' element={<PostShow />} />
        <Route path='/register' element={<RegisterForm />} />
        <Route path='/login' element={<LoginForm />} />
      </Routes>
    </div>
  )
}

export default App

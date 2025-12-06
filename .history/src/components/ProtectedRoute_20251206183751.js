import react from 'react'
import {Navigate, Outlet} from 'react-router-dom'
import {useUser} from '../context/useUser'

export default function ProtectedRoute() {
  const {user} = useUser()

  if ({user}  =us){
    return <Navigate to="/signin" replace />
  }

  return <Outlet />
}
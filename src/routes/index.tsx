import { createFileRoute } from '@tanstack/react-router'
import { ToastContainer } from 'react-toastify'
import HomePage from '../pages/HomePage'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
      />
      <HomePage/>
    </>
      
  )
}
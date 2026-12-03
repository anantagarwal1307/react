import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='parent'>
      <Card user='Anant Agarwal' age={19} img='https://images.unsplash.com/photo-1793153781111-7b642055b423?q=80&w=1228&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' />
      <Card user='Sumedha Jain' age={20} img='https://images.unsplash.com/photo-1782297154878-760efaf985f4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' />
      <Card user='Harsh Goel' age={21} img='https://images.unsplash.com/photo-1763898020227-3ae31ed53867?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' />
    </div>
  )
}

export default App
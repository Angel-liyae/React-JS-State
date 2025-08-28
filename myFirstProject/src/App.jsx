
import './App.css'
import PropsChild from './components/PropsChild'
import Photo from '../public/Photo1.jpg'
import Photo1 from '../public/Photo2.jpg'



function App() {
  return (
    <>
      <PropsChild share={Photo} share1={Photo1} />
    </>
  )
}

export default App

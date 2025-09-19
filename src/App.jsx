
import './App.css'
import ButtonClick from './ButtonClick'
import CounterApp from './CounterApp'
import ObjectShow from './ObjectShow'
import Products from './Products'
import TextInputControl from './TextInputControl'
import HideShow from './HideShow'
import ChangeBackgroundColor from './ChangeBackgroundColor'
import DarkLightMode from './DarkLightMode'
import Countries from './Countries'
function App() {
  

  return (
    <>
      <DarkLightMode></DarkLightMode>
      <TextInputControl></TextInputControl>
      <HideShow></HideShow>
      <h1>Vite + React</h1>
      <ButtonClick></ButtonClick>
      <ObjectShow></ObjectShow>
     <Products></Products>
     <CounterApp></CounterApp>
      <ChangeBackgroundColor></ChangeBackgroundColor>
      <Countries></Countries>
     </>
    
  )
}

export default App

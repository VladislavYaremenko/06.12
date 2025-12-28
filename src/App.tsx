import './App.css'
import Card from './components/Card'

function App() {

  return (
    <div id="main">
      <Card link="/1.png" text='Javascript для дітей - Морган Нiк' number='67424215' price='320₴'/>
      <Card link="/2.png" text='Книга Python для дітей' number='64528531' price='510₴'/>
      <Card link="/3.png" text='Перші кроки Java' number='57396836' price='479₴'/>
    </div>
  )
}

export default App

import { useState } from 'react'

import './App.css'

function App() {
  const [showText, setShowText] = useState(true)


  return (
    <>
      <section>
        <h2>2.Оператор &&</h2>
        <button onClick={() => setShowText(!showText)}>
          Скрыть/Показать текст
        </button>
        {
          showText && 
          <p>
            React очень удобен для интерфейса
          </p>
          
        }
      </section>
      
        <UserCard 
        title="Artur" 
        author="Artur"/>

        <UserCard 
        title="rutrA" 
        author="rutrA "/>


    </>
  )
}

function UserCard({title, author}){
  const [online, setOnline] = useState(false)
  const [txt,setTxt] = useState(false)
  return(
    <>
    <div className='user'>
      <h2>{title}</h2>

      <p>{author}</p>

      <p>{online}</p>
     
      <button onClick={() => setOnline(!online)}>
        Онлайн/Офлайн
      </button>
      {
        online 
        ? <p>Oнлайн</p>
        : <p>Оффлайн</p>
      }
      <button onClick={() => setTxt(!txt)}>
        Секретная информация
      </button>
      {
        txt && 
        <img src="https://img.goodfon.ru/original/6720x4480/c/92/minimalizm-serdtse-chiornyi-fon-minimalism-heart-black-backg.jpg" alt="" />
      }
    </div>
    </>
    
  )
}


export default App

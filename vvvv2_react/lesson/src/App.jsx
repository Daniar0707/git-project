import { useState } from 'react'

import './App.css'

function App() {
  const [isAuth, setIsAuth] = useState(false)
  const [showText, setShowText] = useState(true)
  const [age, setAge] = useState(16)
  const [isDark, setIsDark] = useState(false)

  return (
    <>
    <div  className={isDark ? 'app dark' : 'app'}>
      <h1> Conditional Rendering </h1>

      <section>

        <h2>Смена темы</h2>

        <button onClick={() => setIsDark(!isDark)}>
          Сменить тему
        </button>

        <p>
          Текущая тема:
          {
            isDark
            ? 'темная'
            : 'светлая'
          }
        </p>
      </section>
      <section>
        <h2>1. Авторизация</h2>

        <button onClick={() => setIsAuth(!isAuth)}>
          Войти/Выйти
        </button>
        {
          isAuth
          ? (
            <div className='card'>
                <h3>Artur</h3>
                <p>Age:17</p>
                <p>City:Bishkek</p>
            </div>
          ) : (
            <p>Вы не авторизовались</p>
          )
        }
      </section>
      <section>
        <h2>3. Проверка возраста</h2>

        <button onClick={() => setAge(age+1)} className='green'>
          Увеличить возраст
        </button>
        <button onClick={() => setAge(age-1)} className='red'>
          Уменьшить возраст
        </button>
        <p>Возраст:{age}</p>
        {
          age >= 18
            ? (
              <p className='green'>Доступ разрешен</p>
            ) :(
              <p className='red'>Доступ запрещен</p>
            )
        }
      </section>
    </div>

    </>
  )
}

// function UserCard(props){
//   return(
//     <>
//         <div className='user'>
//         <h3>{props.name}</h3>
//         <p>Возраст : {props.age}</p>
//         <p>Страна : {props.country}</p>
//         </div>
//     </>
//   )
// }

export default App
    {/* <div className='card'>
      <h2>1. Props</h2>

    <UserCard 
    name="Daniar" 
    age={13} 
    country="KG" 
    />

    <UserCard 
    name="Maxim" 
    age={13} 
    ciuntry="Germany" 
    />
    </div> */}
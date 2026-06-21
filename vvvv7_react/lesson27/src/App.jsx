  import { useState, useEffect} from 'react'
  import axios from 'axios'
  import './App.css'

  function App() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const[error, setError] = useState("")
    const [search, setSearch] = useState("")
    const [searchCity,setSearchCity]  = useState("")

    useEffect(()=>{
      getUsers()
    },  [])
    
    async function getUsers() {
      try{
        setLoading(true);
        setError("")

        const response = await axios.get("https://jsonplaceholder.typicode.com/users")

        setUsers(response.data)

    }catch(err){
      setError('Не удалось загрузить данные')
      console.error(err)
    }finally{
      setLoading(false)
    }
    }
    const filtereUsers = users.filter((user)=>{
      return       user.name.toLowerCase().includes(search.toLowerCase()) &&
             user.address.city.toLowerCase().includes(searchCity.toLowerCase())

    })
    return (
      <>
        <div className='container'>
          <h1>Список пользователей</h1>
          <h4>{users.length}</h4>
          <button onClick={getUsers}>
            Обновить данные
          </button>

          <input type="text" placeholder='Поиск по имени'
          value={search}
          onChange={(e)=>{setSearch(e.target.value)}}/>
          <input type="text" placeholder='Поиск по городам'
          value={searchCity}
          onChange={(e)=>{setSearchCity(e.target.value)}} />

          {loading && <h2>Загрузка...</h2>}
          {error && <h2>{error}</h2>}
          {!loading &&
           !error &&
          
          filtereUsers.map((user) => (
            <div key={user.id} className='card'>
              <h3>{user.name}</h3>
              <p>
                <strong>Email:</strong>{user.email}
              </p>
              <p>
                <strong>Phone:</strong>{user.phone}
              </p>
              <p>
                <strong>Site:</strong>{user.website}
              </p>
              <p>
                <strong>City</strong>{user.address.city}
              </p>
              <p>
                <strong>Company</strong>{user.company.name}
              </p>
            </div>
          ))}
        </div> 
      </>
    )
  }



  export default App

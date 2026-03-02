import { useState, useEffect} from 'react'


function App() {
  const [time, setTime] = useState(new Date)

  const hour = time.getHours().toString().padStart(2, '0')
  const minutes = time.getMinutes().toString().padStart(2, '0')
  const second = time.getSeconds().toString().padStart(2, '0')
  const day = time.getDate().toString().padStart(2, '0')
  const month = (time.getMonth() + 1)
  .toString()
  .padStart(2, '0');
  const year = time.getFullYear();

useEffect(() => {
  setInterval(() => {
    setTime(new Date)
  }, 1000)
},[])

  return (
      
    <div className="wrapper">
      <div className="clock-card">
        <div className="date">
          {day}.{month}.{year}
        </div>

        <div className="time">
          <span>{hour}</span>
          <div className="dots">:</div>
          <span>{minutes}</span>
          <div className="dots">:</div>
          <span>{second}</span>
        </div>
      </div>
    </div>
  )
}

export default App

import { useState,useEffect } from "react";
import "./App.css";
import Recipe from './recipe.jsx'

function App() {
  const [fd, setfd] = useState("");

  const [data, setdata] = useState([]);


  
  useEffect( ()=>{
      let api = `https://www.themealdb.com/api/json/v1/1/search.php?s=${fd}`
      fetch(api)
      .then(resp=>resp.json())
      .then(data=>setdata(data.meals));
  },[fd]);




  return (
    <>
      <nav>
        <div className="search">
          <input
            type="text"
            placeholder="enter your food"
            value={fd}
            onChange={(e) => setfd(e.target.value)}
          />
          <button >Searsh</button>
        </div>
      </nav>

      <section>
        <Recipe articles={data}/>
      </section>
    </>
  );
}

export default App;

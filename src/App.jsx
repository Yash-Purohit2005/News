import Navbar from "./components/Navbar"
import Trending from "./components/Trending"
import Card from "./Card"
import { useEffect, useState } from "react";

function App() {


  const[news,setNews]=useState([]);
  const[input,setInput]=useState("");


  async function fetchData(query) {
    try {
      // Replace YOUR_API_KEY with your actual API key if needed
      const response = await fetch(
         `https://newsapi.org/v2/everything?q=${query}&apiKey=e0361cc380074191af8aacc145f3bafa`
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      console.log(data);
      setNews(data.articles || []);
    } catch (err) {
      console.error("Error fetching data:", err);
      
    } 

  }

  useEffect(()=>{

    fetchData("india");
  },[]);


  return (
    <>
      <Navbar input={input} setInput={setInput} fetch={fetchData}/>
      <Trending  fetchData={fetchData}/>
      <Card news={news}/>
    </>
  )
}

export default App

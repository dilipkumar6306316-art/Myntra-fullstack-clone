

import Footer from "../components/Footer";
import Header from "../components/Header";


import "../index.css";
import HomeItem from "../components/HomeItem";
import Home from "./Home";
import { Outlet } from "react-router-dom";
import FetchItems from "../components/Fetchitem";
import { useSelector } from "react-redux";
import LoadingSpinner from "../components/LoadingSpinner";

function App() {

  const fetchStatus = useSelector((store) => store.fetchStatusSlice);







  return (
    <>
<Header></Header>
    


<FetchItems/>

{fetchStatus.currentlyFetching ? <LoadingSpinner/> :   <Outlet/> }
  
  

    <Footer></Footer>


    
    
    </>
  );
}

export default App;
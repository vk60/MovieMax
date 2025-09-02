import Image from "next/image";
import Movies from "./components/Movies";
import Navbar from "./components/Navbar";
export default function Home() {
  return (
    <div>
       <Navbar/>
       <Movies/> 
    </div>
  );
}

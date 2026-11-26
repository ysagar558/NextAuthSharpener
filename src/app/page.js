import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to My Website</h1>
      <div className="home-buttons">
        <Link href="/">Home</Link>
        {" | "}
        <Link href="/login">Login</Link>
        {" | "}
        <Link href="/dashboard">Dashboard</Link>
      </div>

      <div style={{padding:"50px",paddingLeft:"10px"}}>
      <p>
        This is the home page of my Next.js application.
      </p>
      </div>

      
      </div>
    
  );
}

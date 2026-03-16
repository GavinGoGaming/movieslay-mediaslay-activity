"use client";
import { useRouter } from "next/navigation";

export default function Home() {

  const router = useRouter();

  return (
    <main>
      <div className="select mediaslay" onClick={()=>{
        router.push("https://media.movieslay.com/?discordactivity")
      }}>
        <img src="/media/square_rounded.png" alt="Movieslay" />
        <div className="info">
          <h2>Mediaslay</h2>
        </div>
      </div>
      <div className="middle">
        <b>Note</b>: Neither apps automatically sync with
        <br />
        other users yet, as Sessions are not released.
      </div>
      <div className="select movieslay" onClick={()=>{
        router.push("https://movieslay.com/?discordactivity")
      }}>
        <img src="/movie/square_rounded.png" alt="Movieslay" />
        <div className="info">
          <h2>Movieslay</h2>
        </div>
      </div>
    </main>
  );
}

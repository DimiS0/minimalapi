import { useEffect, useState } from "react";

async function fetchChessUser() {
  const request = await fetch("https://api.chess.com/pub/player/dimitri_stoyan");
  return await request.json();
}

async function fetchChessStat() {
  const request = await fetch("https://api.chess.com/pub/player/dimitri_stoyan/stats");
  return await request.json();
}

export default function ChessKaart() {
  const [userData, setUserData] = useState(null);
  const [userStat, setUserStat] = useState(null);

  useEffect(() => {
    async function laad() {
      // beide fetches tegelijk
      const [user, stat] = await Promise.all([fetchChessUser(), fetchChessStat()]);
      setUserData(user);
      setUserStat(stat);
    }
    laad();
  }, []);

  // wachten tot de data er is, anders crasht userData.avatar
  if (!userData || !userStat) return <p>Loading...</p>;

  return (
    <article className="artiekel-kaart">
      <div className="artiekelchess">
        <img src={userData.avatar} alt="" />
        <h3>{userData.username}</h3>
      </div>

      <div className="artiekelchess-Content">
        <p>Rapid rating: <b>{userStat.chess_rapid.last.rating}</b></p>
        <p>Bullet rating: <b>{userStat.chess_bullet.last.rating}</b></p>
        <p>Blitz rating: <b>{userStat.chess_blitz.last.rating}</b></p>
      </div>
    </article>
  );
}
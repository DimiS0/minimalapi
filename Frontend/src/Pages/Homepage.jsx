import "../Pages/style.css"
import ChessKaart from "../Componenten/Chesskaart"

export default function Homepage() {
  return (
    <>
      <main>
        <section className="hero">
          <h1>
            <span className="hero-text">Hi i am Dimi,</span>
            <br />
            <span className="hero-text2">full-stack developer</span>
          </h1>

          <section className="stats">
            <div className="balk"></div>

            <div className="stat1">
              <h2>12+</h2>
              <p>Projects</p>
            </div>

            <div className="stat2">
              <h2>Java</h2>
              <p>main stack</p>
            </div>

            <div className="stat3">
              <h2>NL</h2>
              <p>based</p>
            </div>
          </section>
        </section>
      </main>

      <section className="about">
        <h2>About me</h2>

        <div className="about-grid">
          <div className="card1">
            <div className="card-header">
              <span>icoon1</span>
              <h2>Who am I?</h2>
            </div>

            <p>I'm Dimi, a full-stack developer based in the Netherlands.
              I enjoy building clean, practical web applications and turning ideas into experiences that are easy to use.</p>

            <br />

            <p>My main focus is Java, and I am currently expanding my skills with HTML, CSS, JavaScript and C#.
              I enjoy both the technical side of software development and the creative process of designing a clear user experience.</p>

            <br />

            <p>My goal is to keep improving as a developer by building useful software,
              exploring new technologies and taking on more complex challenges.</p>
          </div>
        </div>
      </section>

       <div className="api-section">
        <h2>Outside of coding</h2>
        <p>My chess stats</p>
        <ChessKaart />
      </div>
    </>
  );
}
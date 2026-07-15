import profile from './profile_icon.png'
import './App.css';

function App() {
  return (
    <div className='pageContainer' >
      <main className='container'>
      <header className='header'>
      <img src={profile} className="App-logo" alt="logo" />
      <h1>Hi!, I am Asshley Dean Wayne Gozar
      </h1>
      <h2>College Student - NU MOA - INF233</h2>
      </header>

        <section className='aboutMe'>
          <h2>About Me:</h2>
          <p>
            Hello!, I am Asshley Gozar. I am very interested learning software technologies. During my times in NU MOA,
             I learned a lot of fundamentals that helped me tackles one of the most difficult challenges I have faced during my college years.
            I am grateful for the things I learned the way and the opportunity to learn.
          </p>
        </section>
        <section className='learned'>
          <h2>Things I have learned from the previous Web Programming</h2>
          <p>Last term, I learned so many things about the fundamentals of Web Programming from the best practices and fundamentals that can be applied to any areas to ensure best industry standard. I learned how to create reusable components, secure credentials and implment strict session security to ensure that user's information would not get compromised.</p>
        </section>
        <section className='skillContainer'>
          <h2>Tools and Technologies I have learned during my stay in NU MOA</h2>
        <div className='skills'>
        <div className='skill1'>
         <ul>
            <li>
              React.js
            </li>
            <li>
              MySQL
            </li>
            <li>CSS</li>
          </ul>
         </div>
         <div className='skill2'>
         <ul>
            <li>
              Work Under Time Pressure
            </li>
            <li>
              Being Resourceful        
            </li>
            <li>
              Problem Solving
            </li>
          </ul>
         </div>
        </div>
        </section>
        <footer>
        <p>
        © 2026 Asshley Gozar | INF 233 | NU MOA | BSIT-MWA
        </p>
      </footer>
      </main>
     
    </div>
  );
}

export default App;

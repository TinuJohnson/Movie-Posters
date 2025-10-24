import React from 'react'
import './MovieSelection.css'
import Avatar from '../assets/avatar.jpg'
import Inception from '../assets/Inception.jpeg'
import Interstellar from '../assets/Interstellar.jpeg'
import JohnWick from '../assets/JohnWick.jpeg'
import SuperMario from '../assets/SuperMario.jpeg' 
import Cinema from '../assets/cinema.png'
import Search from '../assets/search.png'
import Joker from '../assets/Joker.jpeg'
import Jumanji from '../assets/Jumanji.jpg'
import Deadpool from '../assets/Deadpool.jpeg'
import Spiderman from '../assets/Spider man.jpg'
import Hulk from '../assets/Hulk.jpg'
import Venom from '../assets/Venom.jpeg'

const MovieSelection = () => {
  const movies = [
    { title: "AVATAR (2025)", image: Avatar },
    { title: "INCEPTION", image: Inception },
    { title: "INTERSTELLAR", image: Interstellar },
    { title: "JOHNWICK", image: JohnWick },
    { title: "VENOM 3 ", image: Venom },
    { title: "JOKER", image: Joker },
    { title: "JUMANJI\nThe Next Level", image: Jumanji },
    { title: "DEADPOOL", image: Deadpool },
    { title: "SPIDER MAN\nNo Way Home", image: Spiderman },
    { title: "THE INCREDIBLE\nHULK", image: Hulk },
    
  ]

  return (
    <div>
      <div className="movies">
        <div className="search">
          <input type="text" placeholder="Search movies..." />
          <img src={Search} alt="Search"  />
        </div>

        <div className='logo'>
        <h1>Movie Posters</h1>
        <img className="logo" src={Cinema} alt="Logo" />
        </div>

        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </div>


      <div className="movie-list">
        {movies.map((movie, index) => (
          <div className="movie-card" key={index}>
            <img className="image" src={movie.image} alt={movie.title} />
            <h3 style={{ whiteSpace: 'pre-line' }}>{movie.title}</h3>

          </div>
        ))}
      </div>
    </div>
  )
}

export default MovieSelection

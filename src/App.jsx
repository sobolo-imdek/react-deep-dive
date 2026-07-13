import { getImageUrl } from './utils.js';

function Button({ text, color, fontsize, onClick }) {
  return(
 <button style={{ backgroundColor: color, fontSize: fontsize }} onClick={onClick}>
    {text}
  </button>
  )
}

function Profile({ name, profession, awards, discovery, imageId, size}) {
return(
  <>
  <section className="profile">
        <h2>{name}</h2>
        <img
          className="avatar"
          src={getImageUrl(imageId)}
          alt={name}
          width={size}
          height={size}
        />
        <ul>
          <li>
            <b>Profession: </b>
            {profession}
          </li>
          <li>
            <b>Awards:{awards.length} </b>
            ({awards})
          </li>
          <li>
            <b>Discovered: </b>
            {discovery}
          </li>
        </ul>
      </section>
  
  </>
)
}

function BookCard({ title, author}) {
return(
  <div className="book-card">
    <h3>{title}</h3>
    <p> {author}</p>
  </div>
)
}


function ProductCard({ name, price, catergory, inStock }) {
return(
  <div className="product-card">
    <h3>{name}</h3>
    <p>Price: ${price.toFixed(2)}</p>
    <p>Category: {catergory}</p>
    <p>In Stock: {inStock ? 'Yes' : 'No'}</p>
  </div>
)
}


function ProfileCard({name, occupation, location, age, hobbies}) {
   return(
    <>
    <h1>{name}</h1>
    <p>Occupation: {occupation}</p>
    <p>Location: {location}</p>
    <p>Age: {age}</p>
    <p>Hobbies: {hobbies.join(', ')}</p>
    </>
   )
}

function MovieCard({movie}) {

  return(
  <>
    <h2>{movie.title}</h2>
    <p>Director: {movie.director}</p>
    <p>Year: {movie.year}</p>
    <p>Genre: {movie.genre}</p>
  </>
  )
}
export default function Gallery() {

const movie={
  title: "Inception",
  director: "Christopher Nolan",
  year: 2010,
  genre: "Science Fiction"
};

  return (
    <div>
      <h1>Notable Scientists</h1>
      <Profile name="Maria Skłodowska-Curie" imaeId='szV5sdG' profession=" physicist and chemist" awards={["Nobel Prize in Physics", "Nobel Prize in Chemistry", "Davy Medal", "Matteucci Medal"]} discovery="polonium (chemical element)" size={70} />
      <Profile name="Katsuko Saruhashi" imageId='YfeOqp2' profession="geochemist" awards={["Miyake Prize for geochemistry", "Tanaka Prize"]} discovery="a method for measuring carbon dioxide in seawater" size={70} />
      <MovieCard movie={movie} />
      <BookCard title="Harry Potter" author="J.K. Rowling" />
      <BookCard title="Clean Code" author="Robert C. Martin" />
      <BookCard title="Atomic habits" author="James Clear" />
      <ProductCard name="Laptop" price={999.99} catergory="Electronics" inStock={true} />
      <ProductCard name="Smartphone" price={699.99} catergory="Electronics" inStock={false} />
      <ProductCard name="Headphones" price={199.99} catergory="Electronics" inStock={true} />
      <ProfileCard name="John Doe" occupation="Software Engineer" location="San Francisco, CA" age={30} hobbies={["coding", "hiking", "photography"]} />
      <Button text="Click Me" color="blue" fontsize="16px" onClick={() => alert('Button clicked!')} />
    </div>
  );
}

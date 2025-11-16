import { useState } from 'react'
import { data } from './data';
import { dataTwo } from './dataTravelling';
import { dataThree } from './dataFood';
import { dataFour } from './dataFour';
import './App.css';

function App() {
  const [wishes, setWishes] = useState(data);
  const [travel, setTravel] = useState(0);
  const [eat, setEat] = useState(0);
  const [otherThing, setOtherThing] = useState(0);

  const { image } = dataTwo[travel];
  const { food } = dataThree[eat];
  const { thing } = dataFour[otherThing];

  const removeWish = (id) => {
    let newWishes = wishes.filter(element => element.id !== id);
    setWishes(newWishes);
  }

  const prevTravel = () => {
    setTravel((travel => {
      travel--;
      if (travel < 0) {
        travel = dataTwo.length - 1;
      }
      return travel;
    }))
  }

  const nextTravel = () => {
    setTravel((travel => {
      travel++;
      if (travel > dataTwo.length - 1) {
        travel = 0;
      }
      return travel;
    }))
  }

  const prevEat = () => {
    setEat((eat => {
      eat--;
      if (eat < 0) {
        eat = dataThree.length - 1;
      }
      return eat;
    }))
  }

  const nextEat = () => {
    setEat((eat => {
      eat++;
      if (eat > dataThree.length - 1) {
        eat = 0;
      }
      return eat;
    }))
  }

  const prevOtherThing = () => {
    setOtherThing((otherThing => {
      otherThing--;
      if (otherThing < 0) {
        otherThing = dataFour.length - 1;
      }
      return otherThing;
    }))
  }

  const nextOtherThing = () => {
    setOtherThing((otherThing => {
      otherThing++;
      if (otherThing > dataFour.length - 1) {
        otherThing = 0;
      }
      return otherThing;
    }))
  }

  return (
    <div className='container'>
      <div>
        <h1>List of {wishes.length} New Year's wishes</h1>
      </div>

      {wishes.map((item) => {
        const { id, wish, description } = item;
        return (
          <div key={id} className="wish-card">
            <div className="wish-item">
              <h1 className="wish-text">{wish}</h1>
            </div>

            <div className="description">
              <p>{description}</p>
            </div>

            {wish === "Travelling" && (
              <div className="slider-container">
                <img src={image} width='300px' alt='travel' />
                <div className='btn'>
                  <button onClick={prevTravel}>Previous</button>
                  <button onClick={nextTravel}>Next</button>
                </div>
              </div>
            )}

            {wish === "Food" && (
              <div className="slider-container">
                <img src={food} width='300px' alt='food' />
                <div className='btn'>
                  <button onClick={prevEat}>Previous</button>
                  <button onClick={nextEat}>Next</button>
                </div>
              </div>
            )}

            {wish === "Other things" && (
              <div className="slider-container">
                <img src={thing} width='300px' alt='other thing' />
                <div className='btn'>
                  <button onClick={prevOtherThing}>Previous</button>
                  <button onClick={nextOtherThing}>Next</button>
                </div>
              </div>
            )}

            <div className="remove-btn">
              <button onClick={() => removeWish(id)}>Remove</button>
            </div>
          </div>
        )
      })}

      <div className="delete-all">
        <button onClick={() => setWishes([])}>
          Delete all
        </button>
      </div>
    </div>
  );
}

export default App;

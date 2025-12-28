import './Card.css';

type CardProps = {
  link: string;
  text: string;
  number: string;
  price: string;
};

function Card({ link, text, number, price }: CardProps) 
{
  return <div id="Card">
    <img src={link} alt="Книга" />
    <p>{text} {number}</p>
    <p id='price'>{price}</p>
  </div>
}

export default Card
import "./Card.scss";
import { formatDistance } from "date-fns";
import { ru } from "date-fns/locale";
import type { CardType } from "../../../../state/ducks";

const Card = ({ card }: { card: CardType }) => {
  return (
    <article className="card">
      <h3 className="card__header">{card.title}</h3>
      <section className="card__description">
        <p>{card.description}</p>
      </section>
      <section className="card__info">
        <div className="card__comments comments">
          <div className="comments__image">
            <img
              src="src/assets/images/comment.svg"
              alt="Количество комментариев"
              width={20}
              height={20}
            />
          </div>
          <span>{card.comments.length}</span>
        </div>
        <div className="card__due-date">
          {`создана ${formatDistance(card.date, new Date(), {
            addSuffix: true,
            locale: ru,
          })}`}
        </div>
      </section>
    </article>
  );
};

export default Card;

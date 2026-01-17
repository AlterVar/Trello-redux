import { useState, type MouseEvent } from "react";
import "./Column.scss";
import { useForm } from "react-hook-form";
import {
  addCard,
  editColumn,
  selectCardsForColumn,
  type CardType,
  type ColumnType,
} from "../../../../state/ducks";
import { emptyCard } from "../../../../../mocks/initialData";
import generateId from "../../../shared/utils/generateId";
import Card from "../../cards/card/Card";
import { useAppDispatch, useAppSelector } from "../../../../state/hooks";
import { usePopup } from "../../../shared/utils/usePopup";
import { setActiveCardId } from "../../../../state/ducks/cards";
import CardPopup from "../../cards/card-popup/CardPopup";
import PopupWrapper from "../../../shared/features/popupWrapper";

interface Props {
  column: ColumnType;
}

const Column = ({ column }: Props) => {
  const {
    register: columnRegister,
    handleSubmit: handleColumnSubmit,
    getValues: getColumnValues,
  } = useForm<ColumnType>({
    defaultValues: column,
  });
  const {
    register: cardsRegister,
    handleSubmit: handleCardsSubmit,
    setValue: setCardValue,
    getValues: getCardValues,
  } = useForm<CardType>({
    defaultValues: emptyCard,
  });

  const currentUser = useAppSelector((state) => state.users.currentUser);
  const dispatch = useAppDispatch();
  const shownCards = useAppSelector(selectCardsForColumn(column.id));
  const [isEditMode, setIsEditMode] = useState(false);
  const [isAddingMode, setIsAddingMode] = useState(false);
  const [isMenuOpened, setIsMenuOpened] = useState(false);
  const popup = usePopup();

  const changeAddingMode = () => setIsAddingMode((prev) => !prev);
  const changeEditMode = () => setIsEditMode((prev) => !prev);
  const handleMenu = () => setIsMenuOpened((prev) => !prev);

  const saveColumnName = () => {
    changeEditMode();
    const newName = getColumnValues("name");
    if (newName) {
      dispatch(editColumn({ ...column, name: newName }));
    }
  };
  const chooseCard = (event: MouseEvent) => {
    const target = event.target as HTMLElement;
    const taskElement = target.closest(".column__card");
    const card = shownCards.find((card) => card.id === taskElement?.id);
    if (card) dispatch(setActiveCardId(card.id));
    popup.openForView();
  };
  const createCard = () => {
    const newCard: CardType = {
      columnId: column.id,
      title: getCardValues("title"),
      description: "",
      comments: [],
      shared: [],
      author: currentUser,
      id: generateId(),
      date: new Date().toISOString(),
    };
    setCardValue("title", "");
    return newCard;
  };
  const saveNewCard = () => {
    changeAddingMode();
    const newCard = createCard();
    if (newCard) dispatch(addCard(newCard));
    return newCard;
  };
	const editNewCard = () => {
		changeAddingMode();
		popup.openForCreate(createCard());
  };
  const cancelNewCard = () => {
    setCardValue("title", "");
    changeAddingMode();
  };

  return (
    <>
      {popup.isOpen && (
        <PopupWrapper>
          <CardPopup popup={popup} />
        </PopupWrapper>
      )}

      <div className="column">
        <div className="column__header">
          <form onSubmit={handleColumnSubmit(saveColumnName)}>
            <input
              className="column__title input"
              type="text"
              {...columnRegister("name")}
              autoFocus
              disabled={!isEditMode}
            />
          </form>
          <button className="btn column__btn" onClick={handleMenu}>
            <img
              src="src/assets/images/dots.svg"
              alt="Открыть действия с колонкой"
              width={40}
              height={40}
            />
          </button>
          {isMenuOpened && (
            <div className="column__settings settings" onClick={handleMenu}>
              <button className="btn settings__btn" onClick={changeEditMode}>
                Переименовать колонку
              </button>
              <button className="btn settings__btn" onClick={changeAddingMode}>
                Добавить карточку
              </button>
            </div>
          )}
        </div>
        <ul
          className="column__cards-list"
          onClick={(event) => chooseCard(event)}
        >
          {shownCards &&
            shownCards.map((card) => (
              <li className="column__card" key={card.id} id={card.id}>
                <Card card={card} />
              </li>
            ))}
        </ul>
        {!isAddingMode && (
          <div className="column__actions">
            <button className="btn actions__btn" onClick={changeAddingMode}>
              <div className="actions__image">
                <img
                  src="src/assets/images/add.svg"
                  alt=""
                  width={15}
                  height={15}
                />
              </div>
              <span>Добавить карточку</span>
            </button>
          </div>
        )}
        {isAddingMode && (
          <div className="column__create-card create-card">
            <form onSubmit={handleCardsSubmit(saveNewCard)}>
              <input
                className="create-card__input input"
                {...cardsRegister("title")}
                type="text"
                placeholder="Добавить карточку..."
                aria-label="Введите название новой карточки"
              />
              <div className="create-card__btns">
                <button type="submit" className="btn create-card__btn">
                  Сохранить
                </button>
                <button
                  type="button"
                  className="btn create-card__btn"
                  onClick={cancelNewCard}
                >
                  Отменить
                </button>
                <button
                  type="button"
                  className="btn create-card__btn"
                  onClick={editNewCard}
                >
                  <img
                    src="src/assets/images/open.svg"
                    alt="Открыть редактор карточки"
                    width={20}
                    height={20}
                  />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </>
  );
};

export default Column;

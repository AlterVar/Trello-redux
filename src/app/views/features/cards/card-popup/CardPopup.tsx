import { useEffect, useRef } from "react";
import "./CardPopup.scss";
import ColmmentsList from "../comments/comments-list/CommentsList";
import { formatDistance } from "date-fns";
import { ru } from "date-fns/locale";
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../../../../state/hooks";
import {
  addCard,
  deleteCard,
  editCard,
  type CardType,
} from "../../../../state/ducks";
import type { UsePopupType } from "../../../shared/utils/usePopup";
import { selectCardById, setActiveCardId } from "../../../../state/ducks/cards";

interface Props {
  popup: UsePopupType;
}
export interface CardFormType extends CardType {
  newComment: string;
}

const CardPopup = ({ popup }: Props) => {
  const cardPopup = useRef<HTMLDialogElement | null>(null);
  const activeCard = useAppSelector(selectCardById()) || popup.newCard as CardType;
	const users = useAppSelector((state) => state.users);
	const columns = useAppSelector((state) => state.columns.items);
	const dispatch = useAppDispatch();

  const { register, handleSubmit, reset, setValue, getValues, control } =
    useForm<CardFormType>({
      defaultValues: activeCard,
    });
  const shared =
    (activeCard?.shared.length &&
      `${activeCard?.author}, ${activeCard?.shared.join(", ")}`) ||
    `${activeCard?.author}`;

  useEffect(() => {
		cardPopup.current?.showModal();
	}, []);

	const handleClose = () => {
		dispatch(setActiveCardId(""));
    popup.closePopup();
  };
	const handleSave = (newCard: CardType) => {
    if (popup.mode === "create") {
			dispatch(addCard(newCard));
    } else {
			dispatch(editCard(newCard));
		}
		popup.openForView();
  };
  const handleCancel = () => {
		popup.openForView();
		reset(activeCard);
  };
  const handleDelete = () => {
    if (activeCard) dispatch(deleteCard(activeCard.id));
    popup.closePopup();
  };

  return (
    <dialog className="card-popup popup" ref={cardPopup} onClose={handleClose}>
      <form action="dialog" onSubmit={handleSubmit(handleSave)}>
        <header className="card-popup__header">
          <input
            className="card-popup__title input"
            aria-label="Введите заголовок карточки"
            {...register("title")}
            placeholder="Заголовок..."
            disabled={!popup.isEditMode}
          />
          <div className="card-popup__actions actions">
            <button
              type="button"
              className="actions__btn btn"
              onClick={() => popup.openForEdit()}
            >
              <img
                src="src/assets/images/edit.svg"
                alt="Редактировать карточку"
                width={20}
                height={20}
              />
            </button>
            <button
              type="button"
              className="actions__btn btn"
              onClick={handleClose}
            >
              <img
                src="src/assets/images/close.svg"
                alt="Закрыть"
                width={20}
                height={20}
              />
            </button>
          </div>
        </header>
        <main className="card-popup__main">
          <div className="card-popup__info">
            <p className="card-popup__author">автор: {activeCard?.author},</p>
            <p className="card__date">
              {activeCard &&
                `создана: ${formatDistance(activeCard.date, new Date(), {
                  addSuffix: true,
                  locale: ru,
                })}`}
            </p>
          </div>
          <section className="card-popup__settings settings">
            <h4 className="settings__title">Настройки</h4>
            <div className="settings__actions">
              <span>Участники:</span>
              {users.users.length > 1 && popup.isEditMode && (
                <select
                  className="settings__select input"
                  {...register("shared")}
                  multiple
                  size={1}
                >
                  {users.users
                    .filter((user) => user.username !== activeCard?.author)
                    .map((user) => (
                      <option key={user.id} value={user.username}>
                        {user.username}
                      </option>
                    ))}
                </select>
              )}
              {!popup.isEditMode && (
                <div className="settings__shared">{shared}</div>
              )}
              <select
                className="settings__select input"
                {...register("columnId")}
                disabled={!popup.isEditMode}
              >
                {columns &&
                  columns.map((column) => (
                    <option key={column.id} value={column.id}>
                      {column.name}
                    </option>
                  ))}
              </select>
            </div>
          </section>
          <section className="card-popup__description description">
            <h4 className="description__title" id="description">
              Описание
            </h4>
            <textarea
              className="description__input input"
              aria-labelledby="description"
              {...register("description")}
              rows={10}
              cols={40}
              disabled={!popup.isEditMode}
              placeholder="Описание..."
            />
          </section>
          {!popup.isEditMode && (
            <ColmmentsList
              register={register}
              setValue={setValue}
              getValues={getValues}
              control={control}
              handleSave={handleSave}
              handleSubmit={handleSubmit}
            />
          )}
          {popup.isEditMode && (
            <div className="card-popup__controls controls">
              <button type="submit" className="btn controls__btn">
                Сохранить
              </button>
              <button
                type="button"
                className="btn controls__btn"
                onClick={handleCancel}
              >
                Отменить
              </button>

							{popup.mode !== "create" && (
								<button
									type="button"
									className="btn controls__btn"
									onClick={handleDelete}
								>
									Удалить
								</button>
							)}
            </div>
          )}
        </main>
      </form>
    </dialog>
  );
};

export default CardPopup;

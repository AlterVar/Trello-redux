import { useState } from "react";
import "./Comment.scss";
import { formatDistance } from "date-fns";
import { ru } from "date-fns/locale";
import type {
  UseFieldArrayRemove,
  UseFormRegister,
  UseFormSetValue,
} from "react-hook-form";
import { type CommentType } from "../../../../../state/ducks";
import type { CardFormType } from "../../card-popup/CardPopup";
import { useAppSelector } from "../../../../../state/hooks";

interface Props {
  comment: CommentType;
  updateCard: () => void;
  remove: UseFieldArrayRemove;
  register: UseFormRegister<CardFormType>;
  index: number;
	setValue: UseFormSetValue<CardFormType>;
}

const Comment = ({
  comment,
  updateCard,
  remove,
  register,
  index,
  setValue,
}: Props) => {
  const [isChanged, setIsChanged] = useState(false);
  const [isEditCurrentComment, setIsEditCurrentComment] = useState(false);
  const currentUser = useAppSelector((state) => state.users.currentUser);

  const editComment = () => {
    setIsChanged(true);
    setIsEditCurrentComment(false);
    updateCard();
  };
  const deleteComment = (index: number) => {
		remove(index);
		updateCard();
  };
  const cancleEditComment = () => {
    setIsEditCurrentComment(false);
    setValue(`comments.${index}`, {
      ...comment,
      body: comment.body,
    });
  };

  return (
    <>
      <div className="comment__header">
        <h5 className="comment__author">{comment.author}</h5>
        <div className="comment__date">{`${
          isChanged ? "изменен" : "создан"
        } ${formatDistance(comment.date, new Date(), {
          addSuffix: true,
          locale: ru,
        })}`}</div>
        {!isEditCurrentComment && currentUser === comment.author && (
          <>
            <button
              type="button"
              className="btn btn_underline comment__btn"
              onClick={() => setIsEditCurrentComment(true)}
            >
              Изменить
            </button>
            <button
              type="button"
              className="btn btn_underline comment__btn"
              onClick={() => deleteComment(index)}
            >
              Удалить
            </button>
          </>
        )}
      </div>
      <div className="comment__body">
        <textarea
          className="comment__input input"
          placeholder="Введите комментарий..."
          disabled={!isEditCurrentComment}
          {...register(`comments.${index}.body`)}
          required
        ></textarea>
        {isEditCurrentComment && (
          <div className="comment__actions">
            <button
              type="button"
              className="btn btn_underline comment__btn"
              onClick={editComment}
            >
              Сохранить
            </button>
            <button
              type="button"
              className="btn btn_underline comment__btn"
              onClick={cancleEditComment}
            >
              Отменить
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Comment;

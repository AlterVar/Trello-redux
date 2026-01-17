import {
  useFieldArray,
  type Control,
  type UseFormGetValues,
  type UseFormHandleSubmit,
  type UseFormRegister,
  type UseFormSetValue,
} from "react-hook-form";
import generateId from "../../../../shared/utils/generateId";
import Comment from "../comment/Comment";
import type { CardType, CommentType } from "../../../../../state/ducks";
import type { CardFormType } from "../../card-popup/CardPopup";
import { useAppSelector } from "../../../../../state/hooks";

interface Props {
  handleSave: (newCard: CardType) => void;
  register: UseFormRegister<CardFormType>;
  setValue: UseFormSetValue<CardFormType>;
  getValues: UseFormGetValues<CardFormType>;
	control: Control<CardFormType>;
	handleSubmit: UseFormHandleSubmit<CardFormType, CardFormType>
}

const ColmmentsList = ({
  handleSave,
  register,
  setValue,
  getValues,
  control,
	handleSubmit
}: Props) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "comments",
	});
	const currentUser = useAppSelector((state) => state.users.currentUser);

  const updateCard = () => {
    const formData = getValues();
    handleSubmit(() => handleSave(formData))();
  };
  const saveComment = () => {
    const newComment: CommentType = {
      id: generateId(),
      date: new Date().toISOString(),
      author: currentUser,
      body: getValues("newComment"),
    };
    setValue("newComment", "");
		append(newComment);
    updateCard();
	};

  return (
    <section className="card-popup__comments comments">
      <h4 className="comments__title">Комментарии</h4>
      <div className="comments__new-comment">
        <textarea
          className="comments__input input"
          id="newCommentBody"
          {...register("newComment")}
          aria-label="Новый комментарий"
          cols={20}
          rows={3}
          placeholder="Введите комментарий..."
        />
        <button
          type="button"
          className="comments__btn btn"
          onClick={saveComment}
        >
          Отправить
        </button>
      </div>
      <div className="comments__story">
        <ul className="comments__list">
          {fields.map((comment, index) => (
            <li className="comments__item comment" key={comment.id}>
              <Comment
                comment={comment}
                updateCard={updateCard}
                remove={remove}
                register={register}
                index={index}
                setValue={setValue}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ColmmentsList;

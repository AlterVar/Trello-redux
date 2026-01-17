import { useForm } from "react-hook-form";
import "./UsernamePopup.scss";
import { useEffect, useRef, type SyntheticEvent } from "react";
import generateId from "../../../shared/utils/generateId";
import {
  addUser,
  changeCurrentUser,
  type UserType,
} from "../../../../state/ducks";
import { useAppDispatch, useAppSelector } from "../../../../state/hooks";

const UsernamePopup = ({
  setIsOpenUsernamePopup,
}: {
  isOpenUsernamePopup: boolean;
  setIsOpenUsernamePopup: (flag: boolean) => void;
}) => {
  const { register, handleSubmit, getValues } = useForm<UserType>({
    defaultValues: { username: "", id: generateId() },
  });
  const usernamePopup = useRef<HTMLDialogElement | null>(null);
  const currentUser = useAppSelector((state) => state.users.currentUser);
  const users = useAppSelector((state) => state.users.users);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const dialog: HTMLDialogElement | null = usernamePopup.current;
    usernamePopup.current?.showModal();

    return () => {
      if (dialog) dialog.closedBy = "closerequest";
    };
  }, [currentUser]);

  const saveUsername = () => {
    const newUsername = getValues("username");
    const oldUser = users.find((user) => user.username === newUsername);
    if (newUsername && newUsername !== currentUser && !oldUser) {
      dispatch(addUser({ username: newUsername, id: generateId() }));
    }
    if (oldUser) {
      dispatch(changeCurrentUser(newUsername));
    }
    setIsOpenUsernamePopup(false);
  };
  const handleClose = (event: SyntheticEvent<HTMLDialogElement>) => {
    if (!currentUser) {
      const target = event.target as HTMLDialogElement;
      target.closedBy = "none";
      return;
    } else {
      setIsOpenUsernamePopup(false);
    }
  };

  return (
    <dialog
      className="name-popup popup"
      ref={usernamePopup}
      onCancel={(event) => handleClose(event)}
      onClose={handleSubmit(saveUsername)}
    >
      <h2 className="popup__header">Добро пожаловать!</h2>
      <form method="dialog" className="name-popup__form">
        <label className="name-popup__label" htmlFor="username">
          Введи свое имя:
        </label>
        <input
          className="name-popup__input input"
          type="text"
          id="username"
          placeholder="Anonymous"
          {...register("username")}
          required
        />

        <button type="submit" className="name-popup__btn btn">
          Сохранить
        </button>
      </form>
    </dialog>
  );
};

export default UsernamePopup;

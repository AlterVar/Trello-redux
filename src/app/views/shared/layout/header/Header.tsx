import { useState } from "react";
import "./Header.scss";
import { useAppSelector } from "../../../../state/hooks";
import UsernamePopup from "../../../features/users/username-popup/UsernamePopup";
import PopupWrapper from "../../features/PopupWrapper";

const Header = () => {
  const [isOpenUsernamePopup, setIsOpenUsernamePopup] =
    useState<boolean>(false);
  const currentUser = useAppSelector((state) => state.users.currentUser);
  return (
    <>
			{(!currentUser || isOpenUsernamePopup) && (
				<PopupWrapper>
					<UsernamePopup
						isOpenUsernamePopup={isOpenUsernamePopup}
						setIsOpenUsernamePopup={setIsOpenUsernamePopup}
					/>
				</PopupWrapper>
      )}
      {currentUser && (
        <>
          <header className="header">
            <div className="container">
              <p className="header__user-name">Привет, {currentUser}!</p>
              <div className="header__actions actions">
                <div className="actions__image">
                  <img
                    src="src/assets/images/user.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </div>
                <div className="actions__btns">
                  <button
                    className="btn actions__btn"
                    onClick={() => setIsOpenUsernamePopup(true)}
                  >
                    Изменить пользователя
                  </button>
                </div>
              </div>
            </div>
          </header>
        </>
      )}
    </>
  );
};

export default Header;

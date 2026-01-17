import { useReducer } from "react"
import { type CardType } from "../../../state/ducks";

type ModeName = "idle" | "view" | "edit" | "create";
type ModeSettings = {mode: ModeName, isOpen: boolean; newCard?: CardType; isEditMode: boolean };
type ModeActions =
  | { type: "idle" }
  | { type: "view" | "edit" }
	| { type: "create"; payload: CardType};

export const usePopup = () => {
	const [state, setState] = useReducer(
    (state: ModeSettings, action: ModeActions): ModeSettings => {
      switch (action.type) {
        case "idle":
          return {
						...state,
						mode: "idle",
            isOpen: false,
            isEditMode: false,
          };
          break;
        case "view":
          return {
						...state,
						mode: "view",
            isOpen: true,
            isEditMode: false,
          };
          break;
        case "edit":
          return {
						...state,
						mode: "edit",
            isOpen: true,
            isEditMode: true,
          };
          break;
        case "create":
          return {
						...state,
						mode: "create",
            isOpen: true,
            newCard: action.payload,
            isEditMode: true,
          };
      }
    },
    {
      isOpen: false,
      isEditMode: false,
			mode: "idle",
    }
  );
	
	const openForCreate = (newCard: CardType) => {
		setState({ type: "create", payload: newCard});
	}
	const openForView = () => {
		setState({ type: "view" });
	};
	const openForEdit = () => {
    setState({ type: "edit" });
  };
	const closePopup = () => {
    setState({ type: "idle"});
	};
	
	return {
    ...state,
    closePopup,
    openForEdit,
    openForCreate,
    openForView,
  };
}

export type UsePopupType = ReturnType<typeof usePopup>;
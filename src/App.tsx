import { Provider } from "react-redux";
import { persistor, store } from "./app/state/store";
import "./styles/main.scss";
import Home from "./app/views/features/columns/Home";
import { PersistGate } from "redux-persist/lib/integration/react";

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Home />
      </PersistGate>
    </Provider>
  );
}

export default App;

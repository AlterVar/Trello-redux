import Header from "../../shared/layout/header/Header";
import ColumnsList from "./columns-list/ColumnsList";


const Home = () => {
  return (
    <>
      <Header />
      <main className="main">
        <ColumnsList />
      </main>
    </>
  );
};

export default Home;

import Column from "../column/Column";
import "./ColumnsList.scss";
import { useAppSelector } from "../../../../state/hooks";

const ColumnsList = () => {
  const columns = useAppSelector((state) => state.columns.items);

  return (
    <div className="main__columns container">
      {columns &&
        columns.map((column) => (
          <Column
            key={column.id}
            column={column}
          />
        ))}
    </div>
  );
};

export default ColumnsList;

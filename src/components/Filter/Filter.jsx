import { useDispatch, useSelector } from "react-redux";
import { Input, Section } from "./FilterStyled";
import { selectFilter } from "../../redux/selectors";
import { filterTasks } from "../../redux/filter/filterSlice";

export const Filter = () => {
  const filter = useSelector(selectFilter);
  const dispatch = useDispatch();
  return (
    <Section>
      <label>
        <Input
          type="text"
          name="filter"
          placeholder="Anna Havrylova"
          onInput={(e) => {
            dispatch(filterTasks(e.currentTarget.value));
          }}
          value={filter}
        />
      </label>
    </Section>
  );
};

import { FilterContextType } from "@/types/Filters";
import { createContext } from "react";

export const FilterContext = createContext<FilterContextType>({
  filters: {},
  setFilters: () => {},
});

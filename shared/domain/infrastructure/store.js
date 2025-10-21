import { createContext } from "react";
import { defaultState } from "../constants";
import { updateStoreData } from "../../utils";

export const StoreContext = createContext(defaultState);

export const SetStoreContext = createContext(updateStoreData);
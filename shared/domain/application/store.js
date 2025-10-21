import { useContext } from "react";
import { SetStoreContext, StoreContext } from "../infrastructure/store";
// eslint-disable-next-line no-unused-vars
import { defaultState } from "../constants";

// eslint-disable-next-line no-unused-vars
import { updateStoreData } from "../../utils";

/**
 * This hook returns the state in an object, it can return all the data feom the store or a single data from the store
 * @param {(keyof defaultState)[] | keyof defaultState} storeKeys the is the key to be used in the store.
 * @returns {defaultState}
 */
export const useStoreData = (storeKeys = undefined) => {
  const data = useContext(StoreContext);
  if (storeKeys) {
    if (Array.isArray(storeKeys)) {
      const newData = storeKeys.reduce(
        (acc, storeKey) => ({ ...acc, [storeKey]: data[storeKey] }),
        {}
      );
      return newData;
    } else return data[storeKeys];
  }
  return data;
};

/**
 * this hook returns the function that sets the store data
 * @returns {updateStoreData}
 */
export const useSetStoreData = () => {
  return useContext(SetStoreContext);
};

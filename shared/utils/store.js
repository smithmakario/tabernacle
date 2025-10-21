// eslint-disable-next-line no-unused-vars
import { defaultState } from "../domain/constants";

/**
 * gets the value from the store
 * @param {keyof defaultState | (keyof defaultState)[]} storeKey the key used to set the store value, you can either send a single store key or an array of storekeys
 * @returns {defaultState}
 */
export const getStoreFromLS = (storeKey = "") => {
  const existingDataStr = localStorage.getItem("store");
  if (existingDataStr) {
    const existingData = JSON.parse(existingDataStr);
    if (storeKey) {
      if (
        Array.isArray(storeKey) &&
        typeof existingData !== "undefined" &&
        existingData !== null
      ) {
        const newData = storeKey.reduce(
          (acc, storeKey) => ({ ...acc, [storeKey]: existingData[storeKey] }),
          {}
        );
        return newData;
      }
      if (
        typeof existingData !== "undefined" &&
        existingData !== null &&
        existingData[storeKey]
      ) {
        return existingData[storeKey];
      } else {
        return null;
      }
    }
    return existingData;
  }
  return null;
};

/**
 *
 * @param {*} data the data to be store
 * @param {keyof defaultState} storeKey the is the key to be used in the store.
 * @param {boolean} shouldPersist flag to set the data to local storage
 */
// eslint-disable-next-line no-unused-vars
export const updateStoreData = (
  // eslint-disable-next-line no-unused-vars
  data = null,
  // eslint-disable-next-line no-unused-vars
  storeKey = "",
  // eslint-disable-next-line no-unused-vars
  shouldPersist = false
) => {
  return;
};

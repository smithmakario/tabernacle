import { useCallback, useEffect, useState } from "react";
import { IS_MOUNTED_STORE, defaultState } from "../domain/constants";
import { getStoreFromLS } from "../utils";
import { SetStoreContext, StoreContext } from "../domain/infrastructure/store";

const StoreProvider = ({ children }) => {
  const [storeData, setStoreData] = useState(defaultState);

  const updateStoreData = useCallback(
    /**
     *
     * @param {*} data the data to be store
     * @param {keyof defaultState} storeKey this is the key to be used in the store.
     * @param {boolean} shouldPersist flag to set the data to local storage
     */
    (data = null, storeKey = "", shouldPersist = false) => {
      if (storeKey) {
        setStoreData((prevData) => ({
          ...prevData,
          [storeKey]: data,
        }));
        const storedData = { [storeKey]: data };
        if (shouldPersist) {
          const existingData = getStoreFromLS();
          localStorage.setItem(
            "store",
            JSON.stringify({ ...existingData, ...storedData })
          );
        } else if (getStoreFromLS(storeKey)) {
          // this block of code sets a store value to null if the data previuosly existed in localstorage and the flag for shouldPersist has been set to false
          const data = getStoreFromLS();
          delete data[storeKey];
          localStorage.setItem("store", JSON.stringify({ ...data }));
        }
      } else {
        setStoreData(defaultState);
        localStorage.removeItem("store");
      }
    },
    []
  );

  // loads the data from the localstorage into the store if the page get reloaded
  useEffect(() => {
    const existingData = getStoreFromLS();
    if (existingData) {
      Object.keys(existingData).forEach((storeKey) => {
        updateStoreData(existingData[storeKey], storeKey, true);
      });
    }
    updateStoreData(true, IS_MOUNTED_STORE);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <StoreContext.Provider value={storeData}>
      <SetStoreContext.Provider value={updateStoreData}>
        {children}
      </SetStoreContext.Provider>
    </StoreContext.Provider>
  );
};

export default StoreProvider;

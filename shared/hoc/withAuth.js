import { useEffect } from "react";
import { useRouter } from "next/router";
import { useStoreData } from "../domain/application/store";

export const withAuth = (Component) => {
  // eslint-disable-next-line react/display-name
  return () => {
    const { USER, IS_MOUNTED } = useStoreData();
    const router = useRouter();

    useEffect(() => {
      // IS_MOUNTED is a flag that waits for the useffect from store provider to load all the necessary data from localstorage into the store when the page gets reloaded
      if (IS_MOUNTED && (typeof USER === "undefined" || USER == null)) {
        router.push("/login");
      }
    }, [router, USER, IS_MOUNTED]);

    return <>{typeof USER !== "undefined" && USER !== null && <Component />}</>;
  };
};

import { useEffect } from "react";
import { useRouter } from "next/router";
import { useSetStoreData } from "../../shared/domain/application/store";
import { routes } from "../../shared/domain/constants";

const Logout = () => {
  const clearStore = useSetStoreData();
  const router = useRouter();
  useEffect(() => {
    clearStore();
    router.push(routes.login);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  return <></>;
};

export default Logout;

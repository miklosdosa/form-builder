import keycloak from "../../lib/keycloak";

const useLogout = () => {
  const logout = () => {
    keycloak.logout();
  };

  return logout;
};

export { useLogout };

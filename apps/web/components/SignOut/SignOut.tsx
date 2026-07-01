import { Box } from "@mui/material";
import { ComponentType, PropsWithChildren, MouseEvent } from "react";
import { useLogout } from "../../shared/hooks";

interface SignOutProps {
  Component?: ComponentType<any>;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
}

const SignOut = ({
  Component = Box,
  onClick,
  children,
}: PropsWithChildren<SignOutProps>) => {
  const logout = useLogout();

  const handleClick = (e: MouseEvent<HTMLElement, globalThis.MouseEvent>) => {
    onClick?.(e);
    logout();
  };

  return <Component onClick={handleClick}>{children}</Component>;
};

export { SignOut };

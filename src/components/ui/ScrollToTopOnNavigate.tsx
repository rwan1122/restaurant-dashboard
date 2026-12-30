import { useLocation } from "react-router";
import { useEffect } from "react";

export function ScrollToTopOnNavigate(){
  const pathname = useLocation().pathname;

  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'instant'});
  }, [pathname])

  return(null);
}
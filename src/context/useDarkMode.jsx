import { useContext } from "react";
import { DarkModeContext } from "./DarkModeContext";

export default function useDarkMode() {
  const context = useContext(DarkModeContext);
  if (context === undefined) throw new Error("错误的Context");
  return context;
}

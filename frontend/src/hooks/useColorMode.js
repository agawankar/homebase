import { useDispatch, useSelector } from "react-redux";

import { toggleMode as toggleModeAction } from "../store/colorModeSlice";

export const useColorMode = () => {
  const mode = useSelector((state) => state.colorMode.mode);
  const dispatch = useDispatch();

  const toggleMode = () => dispatch(toggleModeAction());

  return { mode, toggleMode };
};

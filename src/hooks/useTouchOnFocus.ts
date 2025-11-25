import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";

import { useSessionContext } from "../context/SessionContext";

export const useTouchOnFocus = () => {
  const { touchSession } = useSessionContext();
  useFocusEffect(
    useCallback(() => {
      touchSession();
    }, [touchSession])
  );
};


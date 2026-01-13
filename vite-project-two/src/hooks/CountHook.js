import { useContext } from "react";
import CountContext from "../contexts/CountContext";

export default function UseCount() {
    return useContext(CountContext);
}
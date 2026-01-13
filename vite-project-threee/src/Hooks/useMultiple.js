import { useContext } from "react"
import MultipleContext from "../contexts/MultipleContext"

export default function useMultiple(){
    return useContext(MultipleContext)
}
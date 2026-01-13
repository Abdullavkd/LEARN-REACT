import Counter from "./components/Counter";
import Card from "./components/Card";
import CountProvider from "./Providers/CountProvider";


export default function AppTwo() {
    return(
        <div>
            <Counter />
            <Card />
            <Card />
            <Card />
        </div>
    )
}
// hooks are techincally regulor function but only be called inside of react component function or other react cutom hooks

import Header from "./components/Header/Header.jsx";
import CoreConcepts from "./components/CoreConcepts.jsx";
import Examples from "./components/Examples.jsx";

function App() {
    return (
        // first we use extra div to return mulitple component
        // but that extra div will create and take part in DOM, so it was making DOM more complex
        //  so we use Fragment (import from react) which does not create extra element in DOM tree
        // but we also can use empty <> and </> instad of fragment, which is more advance way to return mutiple componenet
        <>
            {/* <Header></Header> */}
            <Header />
            <main>
                <CoreConcepts />
                <Examples />
            </main>
        </>
    );
}

export default App;
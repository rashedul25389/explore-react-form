import './App.css';
import ControlledField from './components/ControlledField/ControlledField';
import FamilyTree from './components/FamilyTree/FamilyTree';
import FromAction from './components/FromAction/FromAction';
import HookFrom from './components/Hook/HookFrom';
import ProductManagement from './components/ProductManagement/ProductManagement';
import SImpleForm from './components/SimpleForm/SImpleForm';
import UnControlledFrom from './components/UnControlledFrom/UnControlledFrom';

function App() {
    return (
        <>
            <div className="w-7xl mx-auto mt-10 text-center">
                <h1 className="text-2xl mb-5">Explore React Form</h1>
                {/* <SImpleForm></SImpleForm> */}
                {/* <FromAction></FromAction> */}
                {/* <ControlledField></ControlledField> */}
                {/* <UnControlledFrom></UnControlledFrom> */}
                {/* <HookFrom></HookFrom> */}
                {/* <ProductManagement></ProductManagement> */}
                <FamilyTree></FamilyTree>
            </div>
        </>
    );
}

export default App;

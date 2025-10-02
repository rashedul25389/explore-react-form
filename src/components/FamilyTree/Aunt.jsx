import React, { use } from 'react';
import Cousin from './Cousin';
import { MoneyContext } from './FamilyTree';

const Aunt = ({ asset }) => {
    const [money, setMoney] = use(MoneyContext);

    const handleAddMoney = () => {
        setMoney(money + 5000);
    };
    return (
        <div>
            <h3>Aunt</h3>
            <section>
                <div className="flex">
                    <Cousin asset={asset} name="Tom"></Cousin>
                    <Cousin name="Jom"></Cousin>
                </div>
                <div>
                    <button onClick={handleAddMoney}>Add 5000 Tk</button>
                </div>
            </section>
        </div>
    );
};

export default Aunt;

import React, { use } from 'react';
import { MoneyContext } from './FamilyTree';

const Brother = () => {
    const [money, setMoney] = use(MoneyContext);
    return (
        <div>
            <h3>Brother</h3>
            <button
                className="border border-amber-950 rounded-xl p-2"
                onClick={() => setMoney(money + 500)}>
                Add 500 Tk
            </button>
        </div>
    );
};

export default Brother;

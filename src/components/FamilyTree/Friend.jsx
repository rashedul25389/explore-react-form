import React, { use } from 'react';
import { MoneyContext } from './FamilyTree';

const Friend = () => {
    const [money, setMoney] = use(MoneyContext);
    return (
        <div>
            <h3>Freind</h3>
            <p>Family Got: {money} Tk</p>
        </div>
    );
};

export default Friend;

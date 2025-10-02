import React, { createContext, useState } from 'react';
import './FamilyTree.css';
import Grandpa from './Grandpa';

export const AssetContext = createContext('');
export const MoneyContext = createContext(0);

const FamilyTree = () => {
    const [money, setMoney] = useState(0);
    const asset = 'Diamond';
    const newAsset = 'Gold';
    return (
        <div className="family-tree">
            <h3>FamilTree</h3>
            <p>Family Money:{money}</p>
            <MoneyContext value={[money, setMoney]}>
                <AssetContext.Provider value={newAsset}>
                    <Grandpa asset={asset}></Grandpa>
                </AssetContext.Provider>
            </MoneyContext>
        </div>
    );
};

export default FamilyTree;

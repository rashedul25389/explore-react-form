import React, { useContext } from 'react';
import { AssetContext } from './FamilyTree';

const Special = ({ name, asset }) => {
    const fullNewAsset = useContext(AssetContext);
    console.log('Full New Asset', fullNewAsset);
    return (
        <div>
            <h3>Special: {name}</h3>
            <p>Asset: {asset}</p>
            <p>New Asset: {fullNewAsset}</p>
        </div>
    );
};

export default Special;

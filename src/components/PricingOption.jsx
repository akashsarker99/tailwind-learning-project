import React, { use } from 'react';
import PricingCard from './PricingCard';

const PricingOption = ({pricingPromise}) => {
    const pricingData = use(pricingPromise);
    return (
        <div className='Card-container grid grid-cols-3 gap-7 w-11/12 mx-auto'>
            {
                pricingData.map(pricing => <PricingCard key={pricing.id} pricing={pricing} ></PricingCard>)
            }
        </div>
    );
};

export default PricingOption;
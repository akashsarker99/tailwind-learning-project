import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const PricingCard = ({pricing}) => {
     const {name, price, duration, description, features} = pricing;
    return (
        <div className='bg-white shadow-xl border-2 border-gray-300 p-3 rounded-xl'>
            <div className='card-header'>
                <h2 className='text-2xl font-semibold'>{name}</h2>
                <p className='text-xl font-bold'>{price} / {duration}</p>
            </div>
            <div className='cardd-body mt-2 bg-amber-200 p-4 rounded-xl'>
                <p>{description}</p>
               {
                features.map(feature => <p className='flex gap-2'> <CircleCheckBig></CircleCheckBig> {feature}</p>)
               }
                     
            </div>
                <button className='btn btn-warning mt-3 w-full text-black'>Subscribe</button>
        </div>
    );
};

export default PricingCard;
import React from 'react';

const Links = ({route}) => {
    return (
        <div>
            <li className='hover:bg-green-100 px-3'>{route.name}</li>
        </div>
    );
};

export default Links;
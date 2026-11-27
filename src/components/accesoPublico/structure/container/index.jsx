import React from 'react';
const Container = (props) => {
    const { children } = props;
    return (
        <div className='mw-100 min-vh-100'>
            {children}
        </div>
    );
};
export default Container;
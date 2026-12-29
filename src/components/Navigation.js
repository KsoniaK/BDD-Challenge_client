import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
    return (
        <ul className='navigation-ul'>
            <li className='navigation-ul_li'><button className='navigation-button'><Link to='/home'>Home</Link></button></li>
            <li className='navigation-ul_li'><button className='navigation-button'><Link to='/series'>Séries</Link></button></li>
            <li className='navigation-ul_li'><button className='navigation-button'><Link to='/films'>Films</Link></button></li>
        </ul>
    )
}
export default Navigation;

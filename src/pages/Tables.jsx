import Background from '../assets/images/background/tables.jpeg';
import { getGuests, getGuestsByName } from '../services/guestService';
import { useState, useEffect } from 'react';

const Tables = () => {

const [searchInput, setSearchInput] = useState('');
const [searchName, setSearchName] = useState('');

    const guests = searchName.trim()
        ? getGuestsByName(searchName)
        : getGuests().slice(0, 5);


    useEffect(() => {
        const timer = setTimeout(() => {
            setSearchName(searchInput);
        }, 777);

        return () => clearTimeout(timer);
    }, [searchInput]);
    return (
        <>
            <img src={Background} alt="Tables" className="w-full" />

            <div className="container">
                <h1 className="text-4xl font-subtitle mt-5 text-center">
                    Find your Table
                </h1>

                 <form onSubmit={(e) => e.preventDefault()}>
                    <div className="flex mt-5">
                        <input
                            id="loginEmail"
                            type="text"
                            placeholder="Search by Name..."
                            className="form-control ps-5"
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                        />
                    </div>
                </form>

                <p className="text-2xl mt-5 text-center">
                   Suggestions:
                </p>

               <ul className="text-center">
                    {guests.length > 0 ? (
                        guests.map((guest) => (
                            <li key={guest.id} className="active-state">
                                <a
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setSearchInput(guest.name);
                                    }}
                                >
                                    {guest.name} - {guest.type}
                                </a>
                            </li>
                        ))
                    ) : (
                        <li className="text-gray-500">
                            No guests found.
                        </li>
                    )}
                </ul>
                <br />
                <br />
                <br />
             
                <div className="flex flex-col justify-center items-center ">
                    <h2 className="text-7xl text-center font-subtitle !font-bold">VIP</h2>
                    <p className="text-lg mt-3">Table</p>
                </div>
                 <br />
                <br />
                <div className="flex flex-col justify-center items-center ">
                    <h2 className="text-7xl text-center font-subtitle !font-bold">4</h2>
                    <p className="text-lg mt-3">Chair</p>
                </div>

                <p className="text-center text-2xl mt-5">Erron John C. Lapac - Groom</p>
                <br />
                <br />
                 <p className="text-center text-lg mt-5">Meet Your Tablemates:</p>
                <ul>
                    <li class="active-state text-center">Erron John C. Lapac - Groom</li>
                    <li class="active-state text-center">Erron John C. Lapac - Groom</li>
                    <li class="active-state text-center">Erron John C. Lapac - Groom</li>
                    <li class="active-state text-center">Erron John C. Lapac - Groom</li>
                    <li class="active-state text-center">Erron John C. Lapac - Groom</li>
                </ul>
                <br />
                <br />
           
                <div className="flex justify-center items-center">
                    <a href="/" className="btn btn-primary text-center">
                        Return to home
                    </a>
                </div>
                <br />
                <br />
                <br />
            </div>
        </>
    );
};

export default Tables;
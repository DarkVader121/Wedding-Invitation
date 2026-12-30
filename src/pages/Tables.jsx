import Background from '../assets/images/background/tables.jpeg';
import { getGuests, getGuestsByName, getTablematesByTable  } from '../services/guestService';
import { useState, useEffect } from 'react';

const Tables = () => {

const [searchInput, setSearchInput] = useState('');
const [searchName, setSearchName] = useState('');
const [selectedGuest, setSelectedGuest] = useState(null);

const tablemates = selectedGuest
    ? getTablematesByTable(selectedGuest.table)
    : [];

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

                 <form className="px-5" onSubmit={(e) => e.preventDefault()}>
                    <div className="flex mt-5">
                        <input
                            id="loginEmail"
                            type="text"
                            placeholder="Search by Name..."
                            className="form-control ps-5"
                            value={searchInput}
                            onChange={(e) => {
                                setSearchInput(e.target.value);
                                setSelectedGuest(null);
                            }}
                        />
                    </div>
                </form>
                
                <div className={`fade-in ${searchInput.trim() && !selectedGuest ? 'show h-[180px]' : 'h-[0px]'}`}>
                    <p className="text-2xl mt-5 text-center">
                        Suggestions:
                    </p>

                    <ul className="text-center ">
                        {guests.length > 0 ? (
                            guests.map((guest) => (
                                <li key={guest.id} className="active-state">
                                    <a
                                        href="#"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setSearchInput(guest.name);
                                            setSelectedGuest(guest);
                                        }}
                                    >
                                        {guest.name}
                                    </a>
                                </li>
                            ))
                        ) : (
                            <li className="text-gray-500">
                                No guests found.
                            </li>
                        )}
                    </ul>
                </div>
             
                <div className={`fade-in ${selectedGuest ? 'show' : ''}`}>
                    {selectedGuest && (
                        <>
                            <br />
                            <br />
                            

                            <div className="flex flex-col justify-center items-center">
                                <h2 className="text-6xl text-center font-subtitle !font-bold">
                                    {selectedGuest.table}
                                </h2>
                                <p className="text-lg mt-3">
                                    {selectedGuest["table-number"]}
                                </p>
                            </div>

                            <br />
                            <br />

                            <div className="flex flex-col justify-center items-center">
                                <h2 className="text-6xl text-center font-subtitle !font-bold">
                                    {selectedGuest.chair}
                                </h2>
                                <p className="text-lg mt-3">Chair</p>
                            </div>

                            <br />

                            <p className="text-center text-lg mt-5">
                                Meet Your Tablemates:
                            </p>

                            <ul>
                                {tablemates.map((guest) => (
                                    <a
                                        href="#"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setSearchInput(guest.name);
                                            setSelectedGuest(guest);
                                        }}
                                        key={guest.id}
                                        className="active-state text-center"
                                    >
                                        {guest.name}  
                                        {guest.child && (
                                            <span> with {guest.child}</span>
                                        )}
                                    </a>
                                ))}
                            </ul>

                            <br />
                            <br />
                        </>
                    )}
                </div>
              
           
                <div className="flex justify-center items-center mt-7">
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
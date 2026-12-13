import guests from "../data/guest-list.json";

export const getGuests = () => guests;

export const getGuestsByType = (type) => {
    return guests.filter(guest => guest.type === type);
};

export const getGuestsByName = (name) => {
    return guests
        .filter(guest =>
            guest.name.toLowerCase().includes(name.toLowerCase())
        )
        .slice(0, 5);
};

export const getTablematesByTable = (table) => {
    return guests.filter(guest => guest.table === table);
}
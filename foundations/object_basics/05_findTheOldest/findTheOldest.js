const findTheOldest = function(people) {
    const oldest = people.reduce((oldest, person) => {
        // check death date exists: if not put it as todays year
        if (!("yearOfDeath" in person)) {
            person.yearOfDeath = new Date().getFullYear();
        }
        // calculate ages
        const age = person.yearOfDeath - person.yearOfBirth;
        const oldestAge = oldest.yearOfDeath - oldest.yearOfBirth;

        // return older person
        return age > oldestAge ? person : oldest;
    }, {name: "placeholder", yearOfBirth: 2000, yearOfDeath: 1995});
    return oldest;
};

// Do not edit below this line
module.exports = findTheOldest;

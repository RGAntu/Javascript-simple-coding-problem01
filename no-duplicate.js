const names = [
    "Alice",
    "Bob",
    "Charlie",
    "Diana",
    "Alice",
    "Edward",
    "Fiona",
    "Bob",
    "George",
    "Hannah",
    "Alice",
    "Ian",
    "Julia",
    "Charlie",
    "Kevin",
    "Laura",
    "Bob",
    "Diana",
    "Michael",
    "Nina"
];


function removeDuplicates(names){
    let unique = []
    for(const name of names){
        if(unique.includes(name) === false){
            unique.push(name);
        }
    }

    return unique;
}

const uniqueName = removeDuplicates(names);
console.log(uniqueName);
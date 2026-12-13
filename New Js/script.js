
const user = {
    id: 1,
    name: "Jyotirmay Biswas",
    profile: {
        age: 20,
        address: {
            city: "Delhi"
        },
        social: {
            github: "GandaGhora"
        }
    },
    coins: 0,
    isPremium: false,
    skills: ["HTML", "CSS", "JavaScript"]
};

// 1. Safely city access karo
// Expected: Delhi
console.log(user.profile.address?.city);

// 2. Safely country access karo
// Default: "India"
console.log(user.profile?.country??"India");

// 3. Safely github username access karo
// Default: "Not Connected"
console.log(user.profile?.social.github?.username??"Not Connected");


// 4. Safely LinkedIn access karo
// Default: "Not Connected"
console.log(user.profile?.social?.linkedIn??"Not Connected");


// 5. Coins access karo
// Default: 100
// Valid 0 preserve hona chahiye

console.log(user.coins??100);
// 6. isPremium access karo
// Default: true
// Valid false preserve hona chahiye
console.log(user.isPremium??true);


// 7. Third skill safely access karo
// Expected: JavaScript
console.log(user.skills?.[2]);


// 8. Safely user.settings.theme access karo
// Default: "Light"
console.log(user.user?.settings?.theme??"light")


const users = [
    { id: 1, name: "Jyotirmay", address: { city: "Delhi" } },
    { id: 2, name: "Aman" },
    { id: 3, name: "Rohit", address: { city: "Mumbai" } }
];

function getUserCity(id) {
    const user = users.find(user => user.id === id);

    return user?.address?.city ?? "Unknown";

    // find() + optional chaining + nullish coalescing
    // User ki city return karo
    // City ya user missing ho toh "Unknown" return karo
}

console.log(getUserCity(1));  // Delhi
console.log(getUserCity(2));  // Unknown
console.log(getUserCity(3));  // Mumbai
console.log(getUserCity(99)); // Unknown


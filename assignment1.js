const userAccount = {
    displayName: "Fortune",
    planType: "Premium",
    monthlyCost: 15,
}
console.log(userAccount);

let watchlist = ["The Matrix", "Inception", "Interstellar", "The Dark Knight", "The Boys"]
console.log(watchlist);

// Use the slice method to extract the first 3 items from the watchlist array into a new variable called previewList and then console both previewList and watchlist to see the difference
let previewList = watchlist.slice(0, 3);
console.log(previewList);
console.log(watchlist);

// Splice to delete the second item in the watchlist
console.log(watchlist);

// Use the splice method to remove the final item in the watchlist and insert "Inception" in its place
watchlist.splice(-1, 1, "Inception");
console.log(watchlist);
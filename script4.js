// საკვების შეკვეთა
let restaurantOpen = true;
let wantsMore = true;
let validCard = true;

console.log("გახსენი აპლიკაცია");
console.log("შედი სისტემაში");

if (!restaurantOpen) {
  console.log("რესტორანი დაკეტილია");
  console.log("დაბრუნდი რესტორნების სიაში");
} else {
  console.log("რესტორანი არჩეულია");

  while (wantsMore) {
    console.log("აირჩიე კერძი");
    console.log("დაამატე კალათაში");

    // შეცვალე false-ზე როცა აღარ გინდა დამატება
    wantsMore = false;
  }

  if (validCard) {
    console.log("შეკვეთა წარმატებით დასრულდა");
  } else {
    console.log("გთხოვთ, შეიყვანოთ სხვა ბარათი");
  }
}

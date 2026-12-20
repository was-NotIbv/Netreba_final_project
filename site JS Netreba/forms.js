document.querySelector("form").onsubmit = function(event) {
  event.preventDefault();
  console.log(event);

  let form = event.target;

  console.log(form["name"].value);
  console.log(form["like"].value);
  console.log(form["education"].value);
  console.log(form["agree"].checked);

if(!form["agree"].checked) {
  document.querySelector("label[for=agree]").style.color = "red";
  document.querySelector("label[for=agree]").style.fontWeight = "bold";
}
else {
  document.querySelector("label[for=agree]").style.color = null;
  document.querySelector("label[for=agree]").style.fontWeight = null;
  let message = form["name"].value;
  
  if (form["zodiac"].value == "aries") message += ", за знаком зодіаку Овен,";
  else if (form["zodiac"].value == "taurus") message += ", за знаком зодіаку Телець,";
  else if (form["zodiac"].value == "gemini") message += ", за знаком зодіаку Близнюки,";
  else if (form["zodiac"].value == "cancer") message += ", за знаком зодіаку Рак,";
  else if (form["zodiac"].value == "leo") message += ", за знаком зодіаку Лев,";
  else if (form["zodiac"].value == "virgo") message += ", за знаком зодіаку Діва,";
  else if (form["zodiac"].value == "libra") message += ", за знаком зодіаку Терези,";
  else if (form["zodiac"].value == "scorpio") message += ", за знаком зодіаку Скорпіон,";
  else if (form["zodiac"].value == "sagittarius") message += ", за знаком зодіаку Стрілець,";
  else if (form["zodiac"].value == "capricorn") message += ", за знаком зодіаку Козоріг,";
  else if (form["zodiac"].value == "aquarius") message += ", за знаком зодіаку Водолій,";
  else if (form["zodiac"].value == "pisces") message += ", за знаком зодіаку Риби,"
  else message += " ";

  if (form["education"].value =="school") message += " навчається в школі та ";
  else if (form["education"].value == "univer") message += " навчається в універі та ";
  else message += " просто ";

  message += " обожнює ";

  if(form["like"].value == "cats") message += " котиків!";
  else if(form["like"].value == "dogs") message += " песиків!";
  else if(form["like"].value == "buns") message += " зайчиків!";

  let newBlock = document.createElement("p");
  newBlock.innerText = message;
  document.querySelector("body").appendChild(newBlock);

}
};
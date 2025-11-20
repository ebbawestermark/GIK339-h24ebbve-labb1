
//1. Innan blocket
console.log(namnVar);
/* console.log(namnLet);
console.log(namnConst);  */

//2. I ett block
{
  const namnConst = "Variablernas namn:";
  var namnVar = "Ebba";
  let namnLet = "Nina";
  
  console.log(namnConst);
  console.log(namnVar);
  console.log(namnLet);
  
}

//Efter blocket
/* console.log(namnConst); */
console.log(namnVar);
/* console.log(namnLet); */

/*
1. Beskriver hur var, let och const skiljer sig gällande block. 
"Var" fungerar i hela funktionen. Om man använder en Var-variabel innan den deklareras får 
den inget felmeddelande istället får den värdet undefined. 

"Let" och "Const" existerar endast inom sitt block, så de kan inte nås utanför. Om de deklareras
utanför ett block så ges det ett felmeddelande.
"Let" kan man ändra värde på variabeln, "const" tillåter inte att värdet ändras. 


2. Reflekterar över vad som händer vid olika placering av console.log() (före 
blocket, i blocket, efter blocket). 
När man placerar console.log() före blocket försöker JavaScript läsa variablerna innan de har deklarerats. 
Det gör att var-variabeln visas som undefined, medan let och const ger felmeddelande eftersom de 
inte kan användas innan de är deklarerade.

Inuti blocket fungerar alla tre variabler (var, let och const) som vanligt eftersom de finns tillgängliga där de skapats.

Efter blocket fungerar bara var-variabeln,  let och const endast fungerar endast i blocket och existerar därför inte längre  
utanför blocket.
*/


console.log('3' == 3); // true
console.log('3' === 3); // false

console.log(NaN === NaN); // false
console.log(null == undefined); //true
console.log(null === undefined); //false

console.log(undefined ? 'truthy' : 'falsy'); // falsy


/*
1. Förklarar output för de olika värdena som du testade med == och === och på 
vilket sätt de skiljer sig åt.
== Jämför värdena men ändrar typen först, i vårt exempel "'3' == 3" gör den om en sträng till
ett tal och då får vi true. 
=== Jämför värde och typ, därför blir vårt exempl "'3' === 3" false eftersom en sträng inte är samma som siffran 3. 

console.log('3' == 3); // true = Omvandlar sträng till tal, därför blir den true
console.log('3' === 3); // false = Omvandlar inte sträng, en sträng och ett tal är inte samma sak därför blir den false. 

console.log(NaN === NaN); // false = NaN är aldrig lika med något och blir därför false
console.log(null == undefined); //true Med == anses null och undefined vara lika även om de är olika typer. 
console.log(null === undefined); //false Eftersom de är olika typer så sker ingen omvandling med === och värdet blir false.


2. Förklarar vad som händer när ett uttryck står för sig självt i exempelvis en 
tenerary operator eller inom parenteserna hos en if-sats. 
JavaScript kollar om värdet är truthy eller falsy för att avgöra vilket alternativ som ska köras. 

3. Förklarar vad NaN, undefined och null representerar. 
NaN: "Not a Number" visas när en beräkning inte kan bli ett riktigt tal. 
Undefined: Värdet av en variabel innan den tilldelats något värde. 
Null: Används när man medvetet vill markera att en variabel inte har något värde. 

*/

function greet(name) {
  console.log(name);
  return 'Hej ' + name;
  }
  const greetValue = greet('Ebba');
  console.log(greetValue);

let name = "Kajsa"
console.log(name);


/*
1. Beskriver skillnaden mellan de olika sätten att skapa en funktion
(funktionsdeklaration, funktionsuttryck och arrowfunktion), samt varför du valde 
den varianten som du valde. 
Funktionsdeklaration = Det skapar en funktion med ett namn som "flyttas upp"(Hoistas) i koden, 
så jag kan anropa den både före och efter att den står skriven.
Funktionsuttryck = Det är en funktion som sparas i en variabel.
Här kan jag bara anropa funktionen efter raden där den skapas.
Arrowfunktion = Det är bara ett kortare sätt att skriva ett funktionsuttryck.
Man använder => i stället för function.

Jag valde att använda en funktionsdeklaration eftersom den är tydlig, lätt att läsa och kan anropas
oavsett om anropet står före eller efter i koden.


2. Reflekterar över vad du behöver tänka på gällande varifrån du kan anropa dina 
funktioner (innan/efter funktionerna har skapats).
Man måste tänka på var funktionerna finns i koden. Funktionsdeklarationer kan anropas innan
de står i koden, men funktionsuttryck och arrowfunktioner måste alltid anropas efteråt.


3. Förklararar vad som händer om du ändrar variabeln/parametern name i de olika 
situationerna och hur det påverkar utskrifterna på de olika ställena i koden. 
Parametern name i funktionen är ett eget värde som bara gäller inne i funktionen.
Den globala variabeln name är ett annat värde som gäller utanför. 
Ändrar man den ena påverkas inte den andra, därför kan utskrifterna bli olika.


4. Förklara skillnaden mellan parameter, variabel och argument. 
En parameter är namnet i funktionen (name).
Ett argument är värdet man skickar in i funktionen ("Ebba").
En variabel är ett namn som lagrar ett värde (let name = "Kajsa")
*/
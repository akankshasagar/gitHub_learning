
/*
// 1 km, 400=m, 80=cm
while(kilo > x)
{

     kilo = x / 100;
    console.log(Math.floor( kilo,"KM"));

}
  let meter;
  if( meter=x*10){
    console.log(Math.floor(meter,"M"));

  }*/
  let x = 1480;

let km = Math.floor(x / 100000);
x = x % 100000;

let meter = Math.floor(x / 100);
x = x % 100;

let cm = x;

console.log(km + " KM");
console.log(meter + " M");
console.log(cm + " CM");
let a = 2005;
if(a % 4 == 0) 
{
    console.log( "this is a leap year");

}
else if(a % 4 ==1)
{
    console.log("its not the leap year");
   a = 26;
}

else if (a% 10==0)
{
   console.log("divible by 10");
   a = 3;
}
else if (a %2 ==0)
{
    console.log(1);
    console.log("its even")
}
else {
    console.log(0);
    console.log("its prime or odd no.");  
}
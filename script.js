let str1 ='ABCa';
let str2 ='ABCDEFGA';

let funcStrLenGrThan5 = (str)=>{
  return str.length >5
}
console.log('funcStrLenGrThan5:'+"\r\n"+funcStrLenGrThan5(str1)+"\r\n"+funcStrLenGrThan5(str2));

let funcFirstLastCharEq = (str)=>{
  if (str.charAt(0) == str.charAt(str.length-1)) 
    return "First And Last Char Are Eq:" +str
  else
    return "First And Last Char Are Dif:"  + str
}
console.log('funcFirstLastCharEq:'+"\r\n"+funcFirstLastCharEq(str1)+"\r\n"+funcFirstLastCharEq(str2));

let funcIsLastCharIsUppCase = (str)=>{
  return ((str.charAt(str.length-1) >= 'A')&&(str.charAt(str.length-1) <= 'Z'))
}

console.log('funcIsLastCharIsUppCase:'+"\r\n"+funcIsLastCharIsUppCase(str1)+"\r\n"+funcIsLastCharIsUppCase(str2));

function isArrHasNumDivBy3(arr)
{
  let count = 0;
  arr.forEach((item,i,arr)=>{
    if (item % 3 == 0) 
    {
      count++;
      console.log(`${item} ${i}`)
    }
    if ((count == 0)&&(i == arr.length-1) )
      console.log("The array is not divisible by 3")
  });
}
let arrDiv31=[81,50,47,27,32,801,150,416];
console.log("arrDiv3-1:"+arrDiv31);
isArrHasNumDivBy3(arrDiv31);

let arrDiv32=[10,20,40,50,70,80,100,110];
console.log("arrDiv3-2:"+arrDiv32);
isArrHasNumDivBy3(arrDiv32);


function mapArrToUprLwr(arr)
{
  
  let newArr = arr.map((item)=>{
    if ((item >= 'A') &&(item <= 'Z') )
      return "U"
    return "L"
  });
  return newArr
}
const arrUprLwr=["A","B","c","d","E"];
console.log("mapArrToUprLwr-Bf:"+arrUprLwr+' Af:'+mapArrToUprLwr(arrUprLwr));

function mapArrEvenToInx(arr)
{
  
  let newArr = arr.map((item,i)=>{
    if ((i % 2 == 0) )
      return i.toString()
    return item
  });
  return newArr
}
const arrMapArrEvenToInx=["a","b","c","d","e","f"];
console.log("mapArrEvenToInx-Bf:"+arrMapArrEvenToInx+' Af:'+mapArrEvenToInx(arrMapArrEvenToInx));

function filterAgeGtr18(arr)
{
  
  let newArr = arr.filter((item,i)=>{
    if ((item >= 18) )
      return item
  });
  return newArr
}
const arrFilterAgeGtr18=[10,7,40,50,70,80,15,110];
console.log("filterAgeGtr18-Bf:"+arrFilterAgeGtr18+' Af:'+filterAgeGtr18(arrFilterAgeGtr18));

function filterArrWithoutInx3(arr)
{
  let newArr = arr.filter((item,i)=>{
    if ((i != 3) )
      return item
  });
  return newArr
}
const arrFilterArrWithoutInx3=[2,4,1,2,7,2,8];
console.log("filterArrWithoutInx3-Bf:"+arrFilterArrWithoutInx3+' Af:'+filterArrWithoutInx3(arrFilterArrWithoutInx3));

let arrSpreadAddName=["Olivia","Amelia","Emma","Charlotte","Sophia","Isabella","Ava","Evelyn"];
function spreadAddOneName(name)
{
 arrSpreadAddName=[...arrSpreadAddName,name];
}

console.log("spreadAddName-Bf:"+arrSpreadAddName);
spreadAddOneName("Charlotte");
console.log("spreadAddName-Af:"+arrSpreadAddName);

let arrSpreadMale=["Olivia","Amelia","Emma","Charlotte","Sophia","Isabella","Ava","Evelyn"];
let arrSpreadFmale=["BILL","GEORGE","TOM","MIKE"];

function spreadMaleFmale(arrMale,arrFmale)
{
 return [...arrMale,...arrFmale];
}

console.log("spreadMaleFmale-Bf:"+arrSpreadMale+" "+arrSpreadFmale);
spreadAddOneName("Charlotte");
console.log("spreadMaleFmale-Af:"+spreadMaleFmale(arrSpreadMale,arrSpreadFmale));
// 1 Write a simple JavaScript program to print expected Output using following array.
// Sample array : myColor = ["Red", "Green", "White", "Black"];
// Red,Green,White,Black
// Red+Green+White+Black
// Red,Green,White
// Red
// Green,White
// Red,Green,White,Black,orange
document.write("<b>1 Write a simple JavaScript program to print expected Output using following array.Sample array : myColor = [Red, Green, White, Black];Red,Green,White,BlackRed+Green+White+BlackRedGreen,White Red Green,White Red,Green,White,Black,orange</b>")
let myColor = ["Red", "Green", "White", "Black"];
document.write("</br><b>ans : </b>");
document.write(myColor);
document.write("<br/>");
document.write(myColor.join("+"));
document.write("<br/>");
document.write(myColor.slice(0,3));
document.write("<br/>");
document.write(myColor.at(0));
document.write("<br/>");
document.write(myColor.slice(1,3));
document.write("<br/>");
myColor.push("orange");
document.write(myColor);


// 2.Write a JavaScript program to get sum of all array element using for loop and foreach loop
let array = [1,2,3,4,5,6,7,8,9,10];
let sum = 0;
for(let i=0;i<array.length;i++)
{
    sum = sum + array[i];
}
document.write("</br>");
document.write("</br><b>2.Write a JavaScript program to get sum of all array element using for loop and foreach loop </b>")
document.write("<br/><b>Ans is : </b>");
document.write(" sum of all array element is : "+sum);

let arr = [2,11,20,30,50];
let add = 0;

arr.forEach(function (fun){
    add = add+fun; 
});
document.write("<br/>Sum of all elements of Array using For Each Loop  is = "+add);


// 3.Write a JavaScript program to print a maximum and minimum value of given array.(using function and logic)
function maxMin(num)
{
    let max=num[0];
    let min=num[0];

    for(let i=0;i<num.length;i++)
    {
        if(num[i]>max)
        {
            max=num[i];
        }
        if(num[i]<min)
        {
            min=num[i];
        }
    }
    document.write("</br>");
    document.write("</br><b>3.Write a JavaScript program to print a maximum and minimum value of given array.(using function and logic)</b>");
    document.write("</br><b>Ans is :</b>");
    document.write("maximum value is : "+max);
    document.write("<br/>min value is : "+min);
}
let num = [1,2,6,3,4,8,9,7];
maxMin(num);
// 4.Write a JavaScript program for convert all array element in ASCII value.

let ascci = ['A','B','c','4'];
document.write("Original Array :- "+ascci+"<br/>");
for(i=0;i<ascci.length;i++){
    ascci[i] = ascci[i].charCodeAt(0);
}
document.write("</br>");
document.write("</br><b>4.Write a JavaScript program for convert all array element in ASCII value.</b>");
document.write("</br><b>Ans is :</b>");
document.write("ASCII value :- "+ascci);

// 5.Write a JavaScript program for remove negative values using the filter array function.
// numbers = [-23,-20,-17, -12, -5, 0, 1, 5, 12, 19, 20];
let numbers = [-23,-20,-17, -12, -5, 0, 1, 5, 12, 19, 20];

let result = numbers.filter(function(num){
    return num >= 0;
});
document.write("</br>");
document.write("</br><b>5.Write a JavaScript program for remove negative values using the filter array function.</b>");
document.write("</br><b>Ans is :</b>");
document.write("Positive Numbers:- "+ result);

// 6. Write a JavaScript program using array map() method and return the square of array element.

//  arr = [2, 5, 6, 3, 8, 9];

let Array = [2,5,6,3,8,9];

let square = Array.map((num) => num*num);
document.write("</br>");
document.write("</br><b>6. Write a JavaScript program using array map() method and return the square of array element.</b>");
document.write("</br><b>Ans is :</b>");
document.write("Square of array element :- "+square);

// 7.Write a JavaScript program for sort array in ascending descending.
//numbers = [23,20,17, 12,5, 0, 1, 5, 12, 19, 20];

let sortArr = [23, 20, 17, 12, 5, 0, 1, 5, 12, 19, 20];
sortArr.sort();
document.write("</br>");
document.write("</br><b>7.Write a JavaScript program for sort array in ascending descending.</b>");
document.write("</br><b>Ans is :</b>");

document.write(sortArr);

// 8. Write a JavaScript program which filters out any string which is less than 8 characters. 
// words = ['Python', 'Javascript', 'Go', 'Java', 'PHP', 'Ruby'];

let Arr = ['Python', 'Javascript', 'Go', 'Java', 'PHP', 'Ruby'];

let res = Arr.filter(function(num){
    return num.length >= 8;
});
document.write("</br>");
document.write("</br><b>8. Write a JavaScript program which filters out any string which is less than 8 characters. words = ['Python', 'Javascript', 'Go', 'Java', 'PHP', 'Ruby'];</b>");
document.write("</br><b>Ans is :</b>");
document.write(res);



//9. write a JavaScript program to  to print expected output for following string.
//x = "airplane";    output:- r
//x = "oxoxoxox";   output:- "oXoXoXoX"
//x = "A New Java Book";   
//output:-  "a new java book" , "A NEW JAVA BOOK"

document.write("</br>");
document.write("</br><b>9. write a JavaScript program to  to print expected output for following string.x = airplane;    output:- rx = oxoxoxox;   output:- oXoXoXoX x = A New Java Book;output:-  a new java book , A NEW JAVA BOOK</b>");
document.write("</br><b>Ans is :</b>");

let a = "airplane";
document.write(a.charAt(2));

document.write("<br/>");

let B = "oxoxoxox";
let r = "";
for(i=0;i<B.length;i++){
    if(i%2===0){
        document.write(B[i].toLowerCase());
    }else{
        document.write(B[i].toUpperCase());
    }
} 

let C = "A New Java Book";
document.write("<br/>"+C.toLowerCase()+"<br/>");
document.write(C.toUpperCase());

document.write("<br/><br/>");

// 10. write a JavaScript program for array reverse.


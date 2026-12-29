var arr=[5,7,10,12,3]
var brr=[...arr]
brr[0]=12
console.log(arr[0]+brr[0])


// function add(...arr){
//     let sum=0;
//     for(let a of arr)
//         sum=sum+a;
//     return sum
// }
// console.log(add(3,2,5,6))

// var marvel=["Vivek","Lohith","ajith","babu"]
// var dc=["Prasad","shiva","manish"]
// var heros=[...marvel,...dc];
// console.log(heros)


// var arr=[5,7,10,12,3,51,40]
// let max=arr[0]
// for(let a of arr)
//     if(max<a)
//         max=a;
// console.log(max)



// var arr=[5,7,10,12,3,51,40]
// for(var a of arr)
// {
//     a%2!=0 && console.log(a);
// }


// var b=[2,5,"",7,8]
// console.log(b)
// var a=new Array();
// a[0]=1;
// a[1]=2;
// a[4]=4;
// console.log(a)


// var arr=[5,7,10,12,3,51,40]
// var res=arr.reduce((acc,a)=>acc+(a%2==0?a:0),0);
// console.log(res)
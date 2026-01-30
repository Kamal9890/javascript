

// let age = prompt("Enter your age ")

// if(age >=18)
// {
//     console.log("You are elliglble for vote")
// }

// else {
//     console.log("You are less than 18")
// }


// let num =10
// for(let i =1; i <=10; i++ )
// {
//     console.log(` ${num} * ${i} = ${num*i}`)
// }


let arr = [12,5,1,4]

let temp; 
for(let i =0; i<arr.length; i++)
{
    for(let j  =i +1; j < arr.length; j++)
    {
        if(arr[i] > arr[j])
        {
           temp= arr[i]
           arr[i] = arr[j]
           arr[j] = temp

        }
    }
}

console.log(arr);

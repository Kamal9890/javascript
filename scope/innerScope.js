
const outer = ()=>{
    const name ="Kamal"

    let x=10

    console.log(x);
    

    function inner (){
        console.log(name);
        
    }

    inner()
}

outer()
function calc(a,b)
{
    console.log("i am outer function");
    
    console.log("arithmetic operation");
    function add(a,b)
    {
        console.log("I am inner function");
        console.log(a+b);
        
        
    }
    return add;// so we are returing the refernce of add function calc 
}
/**
 * we know that we can dierctly and easily call the outer function calc bu calc()
 * but for calling add i.e inner function we first need to store its refernce into another variable and call its using function execution
 * and for storing its refernce into any variable wee need to store the functio execution of outer functon since it is returing the refence of inner function
 * 
 */
let exmp=calc();
exmp(10,20);

//this example is not abput closures this was to learn that a function can return another function which is very 
//important prerequisite for closures

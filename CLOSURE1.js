/**
 * Closures always work with nested function-but for this also some conditions are there i.e the outer function should return another function,and tt inner function should have the use of outer variable.
 * Closures are nothing but a very important topic in JS that explains how an inner function is able to access the variables of the outer variable even after the Execution Context is popped out of the stack.
 * This is possible because of Closures=combination of local memory of inner functon and its local enviroment of its  parent.
 * Closures are all because of LEXICAL ENVIROMENT
 * LEXICAL ENVIROMENT IS THE LOCAL MEMORY OF FUNCTION ALONG WITH ITS LEXICAL ENVIROMENT OF ITS PARENT.
 * Lexical Scoping means depending upon the position where a function or a block is defined/declared their accessibility to the outerfunctions's variable is determined.
 * 
 */
function calc()
{
    let a=10;
    let b=20;
    function add()
    {
        console.log(a+b);
        
    }
    return add;
}
let exmp=calc();
exmp();

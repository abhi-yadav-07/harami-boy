async function sleep() {
    return new Promise((reslove ,reject)=>{
        setTimeout(() => {
            reslove (45)
        }, 1000);
    })
    
}
function sum (a ,b,c)
{return (a+b+c)}
// (async function main() {
//     let a = await sleep()
//     console.log(a)
//     let b = await sleep()
//     console.log(b);
// let [x,y , ...rest]=[2,6,8,9,5]
// console.log(x,y ,rest)
let obj={
    a : 4,
    b : 3,
    c:5,
    

}
let {a ,b }=obj
console.log(a , b )
let aar = [1 ,5 ,7 ]
console.log(sum(...aar))
// or
console.log(sum(aar[0],aar[1],aar[2]))
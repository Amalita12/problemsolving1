function escaliers(n){
    if(n<=1){
        return 1
    }
let a =1 // façons pour 1 marche 
let b =1  // façons pour  0 marche 

for (let i =2; i<=n; i++) {
    let c = a+b  // somme des 2 précedents
b=a
a=c
}
return a
}
console.log(escaliers(4)) // affiche 8

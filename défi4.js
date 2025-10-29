let numbers = [3,4,7,6,-5,7,5,10]
let somme = 0
for (let i=0; i<numbers.length; i++){
    if (numbers[i]<0){
        break; // on arrête la boucle si le nombre est négatif
    } else {
    somme = somme+numbers[i]
    }
}
console.log(somme)
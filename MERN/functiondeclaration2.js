function findGreatest (a, b, c){
    if (a>=b && a>=c){
        console.log(a + " is greatest");
    }
    else if (b>=a && b>=c){
        console.log(b + " is greatest");
    }
    else{
        console.log(c + " is greatest");
    }
}

findGreatest(10, 20, 5);
findGreatest(45, 12, 50);
findGreatest(18, 9, 33);

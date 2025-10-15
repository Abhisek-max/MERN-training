function countCalls(){
    if (!countCalls.num){
        countCalls.num=0;
    }
    countCalls.num++;
    console.log("called", countCalls.num, "times");
}

countCalls();
countCalls();
countCalls();
countCalls();
countCalls();
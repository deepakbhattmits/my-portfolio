// Task is we have to flatten the array,
// without using a native flat()
// here we will use recursion 
// i/p arr = [1,2,3,[4,5,[6,7]],[8,9,[10,11,12]]]
// o/p arr = [1,2,3,4,5,6,7,8,9,10,11,12]

// solution
const arr = [1, 2, 3, [4, 5, [6, 7]], [8, 9, [10, 11, 12]]]

const flattenArr = (nestedArr: any[]): any => {
    let result: any[] = []

    const worker = (arr: any[]) => {
        const arrLen = arr.length;
        for (let i = 0; i < arrLen; i++) {
            let el = arr[i]
            if (Array.isArray(el)) {
                worker(el)
            } else {
                result.push(el)
            }
        }
    }
    worker(nestedArr)
    return result
}
console.log('Here is the flattenArr result : ', flattenArr(arr))
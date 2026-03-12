let arr = [];

function generateArray() {
    arr = [];
    const size = 20;

    for (let i = 0; i < size; i++) {
        arr.push(Math.floor(Math.random() * 100) + 1);
    }

    displayArray();
}

function displayArray(highlight = []) {

    const container = document.getElementById("array");
    container.innerHTML = "";

    for (let i = 0; i < arr.length; i++) {

        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = arr[i] * 3 + "px";

        if (highlight.includes(i)) {
            bar.style.backgroundColor = "red";
        }

        container.appendChild(bar);
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function startSort() {
    await mergeSort(0, arr.length - 1);
    displayArray();
}

async function mergeSort(l, r) {

    if (l >= r) return;

    const mid = Math.floor((l + r) / 2);

    await mergeSort(l, mid);
    await mergeSort(mid + 1, r);

    await merge(l, mid, r);
}

async function merge(l, mid, r) {

    let left = arr.slice(l, mid + 1);
    let right = arr.slice(mid + 1, r + 1);

    let i = 0, j = 0, k = l;

    while (i < left.length && j < right.length) {

        if (left[i] <= right[j]) {
            arr[k] = left[i];
            i++;
        } else {
            arr[k] = right[j];
            j++;
        }

        displayArray([k]);
        await sleep(200);
        k++;
    }

    while (i < left.length) {
        arr[k] = left[i];
        displayArray([k]);
        await sleep(200);
        i++;
        k++;
    }

    while (j < right.length) {
        arr[k] = right[j];
        displayArray([k]);
        await sleep(200);
        j++;
        k++;
    }
}
function solve() {
    const input = document.getElementById("inputArray").value;
    const heights = input.split(",").map(Number);

    const n = heights.length;
    let leftMax = new Array(n).fill(0);
    let rightMax = new Array(n).fill(0);

    leftMax[0] = heights[0];
    for (let i = 1; i < n; i++) {
        leftMax[i] = Math.max(leftMax[i - 1], heights[i]);
    }

    rightMax[n - 1] = heights[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        rightMax[i] = Math.max(rightMax[i + 1], heights[i]);
    }

    let water = new Array(n).fill(0);
    let totalWater = 0;

    for (let i = 0; i < n; i++) {
        water[i] = Math.max(
            0,
            Math.min(leftMax[i], rightMax[i]) - heights[i]
        );
        totalWater += water[i];
    }

    document.getElementById(
        "result"
    ).innerText = `Total Water Stored: ${totalWater} Units`;

    drawGrid(heights, water);
}

function drawGrid(heights, water) {
    const grid = document.getElementById("grid");
    grid.innerHTML = "";

    const maxHeight = Math.max(
        ...heights.map((h, i) => h + water[i])
    );

    for (let i = 0; i < heights.length; i++) {
        const column = document.createElement("div");
        column.className = "column";

        for (let level = 0; level < maxHeight; level++) {
            const cell = document.createElement("div");
            cell.className = "cell";

            if (level < heights[i]) {
                cell.classList.add("block");
            } else if (level < heights[i] + water[i]) {
                cell.classList.add("water");
            } else {
                cell.classList.add("empty");
            }

            column.appendChild(cell);
        }
        grid.appendChild(column);
    }
}
